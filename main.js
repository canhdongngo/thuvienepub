// 1. Tách dữ liệu theo định dạng "Tiêu đề - Phụ đề | Link"
function parseRawList(rawData) {
    return (rawData || '')
        .trim()
        .split('\n')
        .filter(line => line.trim() !== '')
        .map(line => {
            const [rawName = '', rawLink = ''] = line.split('|').map(item => item.trim());
            const separatorMatch = rawName.match(/\s[-–—]\s/);
            let title = rawName;
            let subtitle = '';

            if (separatorMatch) {
                const idx = separatorMatch.index;
                title = rawName.slice(0, idx).trim();
                subtitle = rawName.slice(idx + separatorMatch[0].length).trim();
            }

            return {
                fullName: rawName,
                title,
                subtitle,
                link: rawLink
            };
        })
        .sort((a, b) => a.fullName.localeCompare(b.fullName, 'vi', { sensitivity: 'base' }));
}

const datasets = {
    book: {
        label: 'sách',
        placeholder: 'Nhập tên sách hoặc tác giả để tìm nhanh...',
        emptyText: 'Không tìm thấy sách phù hợp.',
        items: parseRawList(typeof rawBookData !== 'undefined' ? rawBookData : '')
    },
    movie: {
        label: 'phim',
        placeholder: 'Nhập tên phim hoặc thông tin để tìm nhanh...',
        emptyText: 'Không tìm thấy phim phù hợp.',
        items: parseRawList(typeof rawMovieData !== 'undefined' ? rawMovieData : '')
    }
};

// 2. Cấu hình phân trang: 2 cột x 10 mục = 20 mục / trang
const ITEMS_PER_COLUMN = 10;
const COLUMNS_PER_PAGE = 2;
const ITEMS_PER_PAGE = ITEMS_PER_COLUMN * COLUMNS_PER_PAGE;

const STORAGE_KEYS = {
    theme: 'shelf_theme_v1'
};

const ALPHABET = [
    'A', 'B', 'C', 'D', 'Đ', 'E', 'G', 'H', 'I', 'K', 'L',
    'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y'
];

function normalizeInitialLetter(text) {
    const first = (text || '').trim().charAt(0);
    if (!first) return '';
    if (/[đĐ]/.test(first)) return 'Đ';
    const base = first
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();
    return /[0-9]/.test(base) ? '#' : base;
}

// 3. Trạng thái hiện tại
let activeTab = 'book';
let activeLetter = 'ALL';
let filteredItems = [...datasets.book.items];
let currentPage = 1;

// 4. DOM Elements
const gridElement = document.getElementById('itemGrid');
const paginationElement = document.getElementById('pagination');
const paginationWrapper = document.getElementById('paginationWrapper');
const metaEl = document.getElementById('resultMeta');
const searchBox = document.getElementById('searchBox');
const letterBarElement = document.getElementById('letterBar');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const tabButtons = document.querySelectorAll('.tab-btn');

// 5. Dark / Light Mode
function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    if (themeToggleBtn) {
        themeToggleBtn.textContent = isDark ? '☀️ Sáng' : '🌙 Tối';
        themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    }
    try {
        localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
        // Bỏ qua nếu trình duyệt chặn storage
    }
}

function initTheme() {
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    }
    const savedTheme = (() => {
        try {
            return localStorage.getItem(STORAGE_KEYS.theme);
        } catch {
            return null;
        }
    })();
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
}

// 6. Chuyển tab Ebook / Movie
function initTabs() {
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            if (!targetTab || targetTab === activeTab) return;

            activeTab = targetTab;
            tabButtons.forEach(b => {
                const isActive = b.dataset.tab === activeTab;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-selected', String(isActive));
            });

            if (searchBox) {
                searchBox.value = '';
                searchBox.placeholder = datasets[activeTab].placeholder;
            }
            activeLetter = 'ALL';
            letterBarElement?.querySelectorAll('.letter-btn').forEach(el => {
                el.classList.toggle('active', el.dataset.letter === 'ALL');
            });

            applyFilters();
        });
    });
}

// 7. Thanh lọc chữ cái
function createLetterButton(value, label) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `letter-btn ${value === activeLetter ? 'active' : ''}`;
    btn.dataset.letter = value;
    btn.textContent = label;
    btn.addEventListener('click', () => {
        activeLetter = value;
        letterBarElement?.querySelectorAll('.letter-btn').forEach(el => {
            el.classList.toggle('active', el.dataset.letter === activeLetter);
        });
        applyFilters();
    });
    return btn;
}

function initLetterBar() {
    if (!letterBarElement) return;
    letterBarElement.innerHTML = '';
    letterBarElement.appendChild(createLetterButton('ALL', 'Tất cả'));
    ['#', ...ALPHABET].forEach(letter => {
        letterBarElement.appendChild(createLetterButton(letter, letter));
    });
}

// 8. Render từng dòng item
function createItemRow(item, overallIndex) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item-row';

    const indexSpan = document.createElement('span');
    indexSpan.className = 'item-index';
    indexSpan.textContent = `${overallIndex}.`;
    itemDiv.appendChild(indexSpan);

    const titleSpan = document.createElement('span');
    titleSpan.className = 'item-title';
    titleSpan.title = item.fullName;

    titleSpan.appendChild(document.createTextNode(item.title));
    if (item.subtitle) {
        const subSpan = document.createElement('span');
        subSpan.className = 'item-subtitle';
        subSpan.textContent = ` - ${item.subtitle}`;
        titleSpan.appendChild(subSpan);
    }
    itemDiv.appendChild(titleSpan);

    if (item.link && item.link !== '#') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'download-btn';
        btn.textContent = 'Tải Xuống';
        btn.addEventListener('click', () => {
            window.open(item.link, '_blank', 'noopener,noreferrer');
        });
        itemDiv.appendChild(btn);
    } else {
        const noLink = document.createElement('span');
        noLink.className = 'no-link';
        noLink.textContent = 'Chưa có link';
        itemDiv.appendChild(noLink);
    }

    return itemDiv;
}

// 9. Phân trang
function getPageItems(totalPages, current) {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(totalPages - 1, current + 1);

    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push('...');
    pages.push(totalPages);

    return pages;
}

function renderPagination() {
    paginationElement.innerHTML = '';
    const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
    if (totalPages <= 1) return;

    const goToPage = (page) => {
        currentPage = page;
        renderPage(currentPage, true);
    };

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '«';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    paginationElement.appendChild(prevBtn);

    getPageItems(totalPages, currentPage).forEach(item => {
        if (item === '...') {
            const dots = document.createElement('span');
            dots.className = 'page-ellipsis';
            dots.textContent = '…';
            paginationElement.appendChild(dots);
            return;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `page-btn ${item === currentPage ? 'active' : ''}`;
        btn.textContent = String(item);
        btn.addEventListener('click', () => goToPage(item));
        paginationElement.appendChild(btn);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.textContent = '»';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
    paginationElement.appendChild(nextBtn);
}

function renderPage(page = 1, shouldScroll = false) {
    gridElement.innerHTML = '';
    const currentConfig = datasets[activeTab];

    const total = filteredItems.length;
    const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
    currentPage = Math.min(Math.max(1, page), totalPages);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    if (metaEl) {
        if (total === 0) {
            metaEl.textContent = 'Hiển thị 0 kết quả';
        } else {
            const endIndex = startIndex + pageItems.length;
            const filterNote = activeLetter !== 'ALL' ? ` • Chữ ${activeLetter}` : '';
            metaEl.textContent = `Hiển thị ${startIndex + 1}–${endIndex} / ${total} ${currentConfig.label}${filterNote} (Trang ${currentPage}/${totalPages})`;
        }
    }

    if (pageItems.length === 0) {
        gridElement.innerHTML = `<div class="empty-state">${currentConfig.emptyText}</div>`;
        paginationElement.innerHTML = '';
        if (paginationWrapper) paginationWrapper.classList.add('is-empty');
        return;
    }

    if (paginationWrapper) paginationWrapper.classList.remove('is-empty');

    for (let colIdx = 0; colIdx < COLUMNS_PER_PAGE; colIdx++) {
        const colStart = colIdx * ITEMS_PER_COLUMN;
        const colItems = pageItems.slice(colStart, colStart + ITEMS_PER_COLUMN);
        if (colItems.length === 0) continue;

        const colDiv = document.createElement('div');
        colDiv.className = 'item-column';

        colItems.forEach((item, idx) => {
            const overallIndex = startIndex + colStart + idx + 1;
            colDiv.appendChild(createItemRow(item, overallIndex));
        });

        gridElement.appendChild(colDiv);
    }

    renderPagination();

    if (shouldScroll) {
        gridElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function applyFilters() {
    const keyword = (searchBox?.value || '').trim().toLowerCase();
    const sourceItems = datasets[activeTab].items;

    filteredItems = sourceItems.filter(item => {
        const matchKeyword = !keyword || item.fullName.toLowerCase().includes(keyword);
        const matchLetter = activeLetter === 'ALL' || normalizeInitialLetter(item.title) === activeLetter;
        return matchKeyword && matchLetter;
    });

    currentPage = 1;
    renderPage(currentPage, false);
}

function filterItems() {
    applyFilters();
}

// Khởi chạy
initTheme();
initTabs();
initLetterBar();
renderPage(currentPage, false);
