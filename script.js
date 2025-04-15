document.addEventListener('DOMContentLoaded', function() {
    // --- Const Declarations ---
    const currentDomainTab = document.getElementById('current-domain-tab');
    const allDomainsTab = document.getElementById('all-domains-tab');
    const currentDomainContent = document.getElementById('current-domain-content');
    const allDomainsContent = document.getElementById('all-domains-content');
    const currentDomainCookiesContainer = document.getElementById('current-domain-cookies');
    const allDomainsCookiesContainer = document.getElementById('all-domains-cookies');
    const infoTitleElement = document.getElementById('info-title');
    const cookieCountElement = document.getElementById('cookie-count');
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');
    const searchResultsInfo = document.getElementById('search-results-info');
    const currentPrevPageBtn = document.getElementById('current-prev-page');
    const currentNextPageBtn = document.getElementById('current-next-page');
    const currentPageInfo = document.getElementById('current-page-info');
    const allPrevPageBtn = document.getElementById('all-prev-page');
    const allNextPageBtn = document.getElementById('all-next-page');
    const allPageInfo = document.getElementById('all-page-info');

    // Feature 2 Consts
    const addCookieBtn = document.getElementById('add-cookie-btn');
    const importCookiesBtn = document.getElementById('import-cookies-btn');
    const exportAllBtn = document.getElementById('export-all-btn');
    const exportFilteredBtn = document.getElementById('export-filtered-btn');
    const exportDomainBtn = document.getElementById('export-domain-btn');
    const deleteFilteredBtn = document.getElementById('delete-filtered-btn');
    const deleteSessionFilteredBtn = document.getElementById('delete-session-filtered-btn');
    const deleteNonPinnedFilteredBtn = document.getElementById('delete-nonpinned-filtered-btn');

    // Cookie Modal Elements
    const cookieEditModal = document.getElementById('cookie-edit-modal');
    const cookieModalTitle = document.getElementById('cookie-modal-title');
    const closeCookieModalBtn = document.getElementById('close-cookie-modal');
    const cancelCookieModalBtn = document.getElementById('cancel-cookie-modal-btn');
    const cookieForm = document.getElementById('cookie-form');
    const cookieFormError = document.getElementById('cookie-form-error');
    const cookieFormOriginalName = document.getElementById('cookie-form-original-name'); // Keep for potential future use
    const cookieFormOriginalDomain = document.getElementById('cookie-form-original-domain'); // Keep for potential future use
    const cookieFormOriginalPath = document.getElementById('cookie-form-original-path'); // Keep for potential future use
    const cookieFormStoreId = document.getElementById('cookie-form-storeId');
    const cookieFormName = document.getElementById('cookie-form-name');
    const cookieFormValue = document.getElementById('cookie-form-value');
    const cookieFormDomain = document.getElementById('cookie-form-domain');
    const cookieFormPath = document.getElementById('cookie-form-path');
    const cookieFormExpirationDate = document.getElementById('cookie-form-expirationDate');
    const cookieFormSecure = document.getElementById('cookie-form-secure');
    const cookieFormHttpOnly = document.getElementById('cookie-form-httpOnly');
    const cookieFormSameSite = document.getElementById('cookie-form-sameSite');

    // Import Modal Elements
    const importModal = document.getElementById('import-modal');
    const closeImportModalBtn = document.getElementById('close-import-modal');
    const cancelImportModalBtn = document.getElementById('cancel-import-modal-btn');
    const importJsonArea = document.getElementById('import-json-area');
    const importConfirmBtn = document.getElementById('import-confirm-btn');
    const importError = document.getElementById('import-error');


    // --- State Variables ---
    let currentDomain = '';
    let currentTabUrl = '';
    let allCookiesMaster = [];
    let filteredCookies = [];
    let pinnedCookies = {};
    const cookiesPerPage = 10;
    let currentDomainCurrentPage = 1;
    let allDomainsCurrentPage = 1;
    let activeTab = 'current';

    // --- Initialization ---
    loadPinnedCookies();
    getCurrentTabInfo(); // Fetches tab info, then cookies, then filters/renders

    // --- Event Listeners ---
    currentDomainTab.addEventListener('click', () => {
        if (activeTab !== 'current') {
            activeTab = 'current';
            switchTab(currentDomainTab, currentDomainContent);
            currentDomainCurrentPage = 1;
            filterAndRender();
        }
    });

    allDomainsTab.addEventListener('click', () => {
        if (activeTab !== 'all') {
            activeTab = 'all';
            switchTab(allDomainsTab, allDomainsContent);
            allDomainsCurrentPage = 1;
            filterAndRender();
        }
    });

    searchInput.addEventListener('input', () => {
        clearSearchBtn.style.display = searchInput.value ? 'block' : 'none';
        filterAndRender();
    });

    clearSearchBtn.addEventListener('click', clearSearch);

    // Pagination Listeners (Ensure elements exist before adding listeners)
    if(currentPrevPageBtn && currentNextPageBtn) {
        currentPrevPageBtn.addEventListener('click', () => handlePagination('current', -1));
        currentNextPageBtn.addEventListener('click', () => handlePagination('current', 1));
    }
    if(allPrevPageBtn && allNextPageBtn) {
        allPrevPageBtn.addEventListener('click', () => handlePagination('all', -1));
        allNextPageBtn.addEventListener('click', () => handlePagination('all', 1));
    }

    // Feature 2 Event Listeners
    if(addCookieBtn) addCookieBtn.addEventListener('click', showAddCookieModal);
    if(importCookiesBtn) importCookiesBtn.addEventListener('click', showImportModal);
    if(exportAllBtn) exportAllBtn.addEventListener('click', () => handleExport('all'));
    if(exportFilteredBtn) exportFilteredBtn.addEventListener('click', () => handleExport('filtered'));
    if(exportDomainBtn) exportDomainBtn.addEventListener('click', () => handleExport('domain'));
    if(deleteFilteredBtn) deleteFilteredBtn.addEventListener('click', () => handleBulkDelete('filtered'));
    if(deleteSessionFilteredBtn) deleteSessionFilteredBtn.addEventListener('click', () => handleBulkDelete('session'));
    if(deleteNonPinnedFilteredBtn) deleteNonPinnedFilteredBtn.addEventListener('click', () => handleBulkDelete('nonpinned'));

    // Cookie Modal
    if(cookieForm) cookieForm.addEventListener('submit', handleSaveCookie);
    if(closeCookieModalBtn) closeCookieModalBtn.addEventListener('click', hideCookieModal);
    if(cancelCookieModalBtn) cancelCookieModalBtn.addEventListener('click', hideCookieModal);

     // Import Modal
     if(closeImportModalBtn) closeImportModalBtn.addEventListener('click', hideImportModal);
     if(cancelImportModalBtn) cancelImportModalBtn.addEventListener('click', hideImportModal);
     if(importConfirmBtn) importConfirmBtn.addEventListener('click', handleImport);

    // Delegated listeners for Edit/Delete buttons on cookie items
    document.body.addEventListener('click', function(event) {
        const editButton = event.target.closest('.edit-cookie');
        const deleteButton = event.target.closest('.delete-cookie');

        if (editButton) {
            const cookieItem = event.target.closest('.cookie-item');
            if (cookieItem && cookieItem.dataset.cookie) {
                try {
                  const cookie = JSON.parse(cookieItem.dataset.cookie);
                  showEditCookieModal(cookie);
                } catch (e) {
                    console.error("Failed to parse cookie data for edit:", e);
                }
            }
        } else if (deleteButton) {
            const cookieItem = event.target.closest('.cookie-item');
             if (cookieItem && cookieItem.dataset.cookie) {
                 try {
                  const cookie = JSON.parse(cookieItem.dataset.cookie);
                  handleDeleteCookie(cookie);
                } catch (e) {
                    console.error("Failed to parse cookie data for delete:", e);
                }
             }
        }
    });

    // --- Core Functions ---
    function switchTab(tab, content) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(cnt => cnt.classList.remove('active'));
        tab.classList.add('active');
        content.classList.add('active');
        updateInfoBar();
        updateSearchPlaceholder();
    }

    function getCurrentTabInfo() {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            let domain = 'N/A';
            if (tabs.length > 0 && tabs[0].url) {
                currentTabUrl = tabs[0].url;
                try {
                    const url = new URL(currentTabUrl);
                    if (url.protocol === 'chrome:' || url.protocol === 'about:') {
                        domain = url.protocol.replace(':', '');
                    } else if (url.hostname) {
                        domain = url.hostname;
                    } else {
                        domain = 'Local File';
                    }
                } catch (e) {
                    console.warn("Could not parse URL:", currentTabUrl, e);
                    if (currentTabUrl.startsWith('file:')) {
                        domain = 'Local File';
                    } else {
                        domain = 'Invalid URL';
                    }
                }
            } else if (tabs.length > 0 && !tabs[0].url) {
               domain = 'Empty Tab';
            }

            currentDomain = domain;
            // Add Cookie button might depend on having a valid domain
            if(addCookieBtn) addCookieBtn.disabled = !currentDomain || ['chrome', 'about', 'Invalid URL', 'Empty Tab', 'N/A', 'Local File'].includes(currentDomain);
            fetchCookies();
        });
    }

    function fetchCookies() {
        if(currentDomainCookiesContainer) currentDomainCookiesContainer.innerHTML = '<div class="loading">Loading cookies...</div>';
        if(allDomainsCookiesContainer) allDomainsCookiesContainer.innerHTML = '<div class="loading">Loading cookies...</div>';

        chrome.cookies.getAll({}, (cookies) => {
            allCookiesMaster = cookies || [];
            filterAndRender();
        });
    }

     function filterAndRender() {
        filterCookies();
        renderActiveTab();
        updateInfoBar();
    }

    function filterCookies() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        let results = [];
        let searchApplied = searchTerm !== '';

        if (activeTab === 'current') {
            results = allCookiesMaster.filter(cookie => {
                // Ensure cookie.domain exists before calling includes
                const domainMatch = currentDomain && cookie.domain && cookie.domain.includes(currentDomain);
                if (!domainMatch) return false;
                return !searchApplied || cookie.name.toLowerCase().includes(searchTerm);
            });
        } else {
            if (searchApplied) {
                results = allCookiesMaster.filter(cookie =>
                    cookie.name.toLowerCase().includes(searchTerm) ||
                    cookie.value.toLowerCase().includes(searchTerm) ||
                    (cookie.domain && cookie.domain.toLowerCase().includes(searchTerm)) // Check domain exists
                );
            } else {
                results = [...allCookiesMaster];
            }
        }

        filteredCookies = results;

        if (searchResultsInfo) {
            if (searchApplied) {
                const count = filteredCookies.length;
                searchResultsInfo.textContent = `Found ${count} result${count !== 1 ? 's' : ''}`;
            } else {
                searchResultsInfo.textContent = '';
            }
        }


         currentDomainCurrentPage = 1;
         allDomainsCurrentPage = 1;
    }

     function renderActiveTab() {
        if (activeTab === 'current') {
            renderCurrentDomainCookies();
        } else {
            renderAllDomainsCookies();
        }
    }

     function clearSearch() {
        if(searchInput) searchInput.value = '';
        if(clearSearchBtn) clearSearchBtn.style.display = 'none';
        filterAndRender();
    }

    // --- Rendering Functions ---
    function renderCurrentDomainCookies() {
        if (!currentDomainCookiesContainer) return;
        renderPaginatedCookies(
            currentDomainCookiesContainer,
            getCurrentDomainPaginatedItems(),
            currentDomainCurrentPage,
            getTotalPages(filteredCookies.length),
            'current'
        );
    }

    function renderAllDomainsCookies() {
        if (!allDomainsCookiesContainer) return;
        const sortedAllCookies = sortCookies(filteredCookies);

        const totalPages = getTotalPages(sortedAllCookies.length);
        if (allDomainsCurrentPage > totalPages) allDomainsCurrentPage = totalPages;
        if (allDomainsCurrentPage < 1) allDomainsCurrentPage = 1;

        const startIndex = (allDomainsCurrentPage - 1) * cookiesPerPage;
        const endIndex = Math.min(startIndex + cookiesPerPage, sortedAllCookies.length);
        const pageItems = sortedAllCookies.slice(startIndex, endIndex);

        const domainGroups = groupCookiesByDomain(pageItems);

        allDomainsCookiesContainer.innerHTML = '';

        if (Object.keys(domainGroups).length === 0) {
            allDomainsCookiesContainer.innerHTML = filteredCookies.length === 0 && (!searchInput || !searchInput.value)
                ? '<div class="no-cookies">No cookies found.</div>'
                : '<div class="no-cookies">No matching cookies found.</div>';
            updatePagination('all', 1, 1);
            return;
        }

        Object.keys(domainGroups).sort().forEach(domain => {
            const domainSection = document.createElement('div');
            domainSection.className = 'domain-section';

            const domainHeader = document.createElement('div');
            domainHeader.className = 'domain-header';
            // Get total count for this domain from the *full* sorted list, not just the page items
            const fullDomainGroup = groupCookiesByDomain(sortedAllCookies)[domain] || [];
            domainHeader.innerHTML = `
                <span>${escapeHtml(domain)}</span>
                <span>(${fullDomainGroup.length} cookies)</span>
            `;

            const domainCookiesContent = document.createElement('div');
            domainCookiesContent.className = 'domain-cookies';

            domainGroups[domain].forEach(cookie => {
                const cookieElement = createCookieElement(cookie);
                if(cookieElement) domainCookiesContent.appendChild(cookieElement);
            });

            domainSection.appendChild(domainHeader);
            domainSection.appendChild(domainCookiesContent);
            allDomainsCookiesContainer.appendChild(domainSection);
        });

        updatePagination('all', allDomainsCurrentPage, totalPages);
    }

    function renderPaginatedCookies(container, items, currentPage, totalPages, type) {
        container.innerHTML = '';

        if (items.length === 0) {
            container.innerHTML = filteredCookies.length === 0 && (!searchInput || !searchInput.value)
                ? '<div class="no-cookies">No cookies found for this domain.</div>'
                : '<div class="no-cookies">No matching cookies found.</div>';
            updatePagination(type, 1, 1);
            return;
        }

        const sortedItems = sortCookies(items);

        sortedItems.forEach(cookie => {
            const cookieElement = createCookieElement(cookie);
            if(cookieElement) container.appendChild(cookieElement);
        });

        updatePagination(type, currentPage, totalPages);
    }

    function createCookieElement(cookie) {
        if (!cookie) return null; // Basic safety check

        const cookieKey = `${cookie.domain}:${cookie.name}`;
        const isPinned = pinnedCookies[cookieKey] || false;

        const cookieItem = document.createElement('div');
        cookieItem.className = `cookie-item ${isPinned ? 'pinned' : ''}`;
        try {
            cookieItem.dataset.cookie = JSON.stringify(cookie);
        } catch (e) {
            console.error("Failed to stringify cookie for data attribute:", cookie, e);
            cookieItem.dataset.cookie = '{}'; // Fallback
        }

        const cookieInner = document.createElement('div');
        cookieInner.className = 'cookie-inner';

        let expirationText = 'Session';
        if (cookie.expirationDate) {
            try {
                // Check against a far future date (e.g., year 2038+)
                if (cookie.expirationDate > 2147483647) {
                   expirationText = 'Never Expires';
                } else {
                   expirationText = new Date(cookie.expirationDate * 1000).toLocaleString();
                }
            } catch (e) {
                expirationText = 'Invalid Date';
            }
        }

        // Determine SameSite display value
        let sameSiteDisplay = 'Lax'; // Default if undefined or null
        if (cookie.sameSite === 'no_restriction') sameSiteDisplay = 'None';
        else if (cookie.sameSite === 'strict') sameSiteDisplay = 'Strict';
        else if (cookie.sameSite) sameSiteDisplay = cookie.sameSite.charAt(0).toUpperCase() + cookie.sameSite.slice(1); // Capitalize 'lax'

        cookieInner.innerHTML = `
            <div class="cookie-header">
                <div class="cookie-name-container">
                    <i class="fas fa-thumbtack pin-icon" title="${isPinned ? 'Unpin Cookie' : 'Pin Cookie'}"></i>
                    <div class="cookie-name" title="${escapeHtml(cookie.name)}">${escapeHtml(cookie.name)}</div>
                </div>
            </div>
            <div class="cookie-details">
                <div><strong>Domain:</strong> ${escapeHtml(cookie.domain)}</div>
                <div><strong>Path:</strong> ${escapeHtml(cookie.path)}</div>
                <div><strong>Expires:</strong> ${expirationText}</div>
                <div>
                    <strong>Flags:</strong>
                    ${cookie.secure ? '<span title="Secure Flag Set">Secure</span>' : ''}
                    ${cookie.httpOnly ? `${cookie.secure ? ', ' : ''}<span title="HttpOnly Flag Set">HttpOnly</span>` : ''}
                    ${!cookie.secure && !cookie.httpOnly ? 'None' : ''}
                </div>
                 <div><strong>SameSite:</strong> ${escapeHtml(sameSiteDisplay)}</div>
            </div>
            <div class="cookie-value" title="Click to copy value">${escapeHtml(cookie.value)}</div>
        `;

        cookieItem.appendChild(cookieInner);

        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'cookie-actions';
        buttonContainer.innerHTML = `
            <button class="btn secondary-btn copy-name" title="Copy cookie name">
                <i class="fas fa-tag"></i> Name
            </button>
            <button class="btn secondary-btn copy-value" title="Copy cookie value">
                <i class="fas fa-copy"></i> Value
            </button>
             <button class="btn secondary-btn edit-cookie" title="Edit Cookie">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn secondary-btn delete-cookie" title="Delete Cookie">
                <i class="fas fa-trash-alt"></i> Delete
            </button>
            <button class="btn primary-btn copy-all" title="Copy all cookie details as JSON">
                <i class="fas fa-clipboard"></i> Copy All
            </button>
        `;
        cookieItem.appendChild(buttonContainer);

        const pinIcon = cookieInner.querySelector('.pin-icon');
        const valueDiv = cookieInner.querySelector('.cookie-value');
        const copyNameBtn = buttonContainer.querySelector('.copy-name');
        const copyValueBtn = buttonContainer.querySelector('.copy-value');
        const copyAllBtn = buttonContainer.querySelector('.copy-all');

        if(pinIcon) {
            pinIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                togglePinCookie(cookie);
            });
        }
        if(valueDiv) valueDiv.addEventListener('click', () => copyToClipboard(cookie.value, 'Cookie value copied!'));
        if(copyNameBtn) copyNameBtn.addEventListener('click', () => copyToClipboard(cookie.name, 'Cookie name copied!'));
        if(copyValueBtn) copyValueBtn.addEventListener('click', () => copyToClipboard(cookie.value, 'Cookie value copied!'));
        if(copyAllBtn) copyAllBtn.addEventListener('click', () => {
            const cookieInfo = JSON.stringify({
                name: cookie.name,
                value: cookie.value,
                domain: cookie.domain,
                path: cookie.path,
                expires: cookie.expirationDate ? new Date(cookie.expirationDate * 1000).toISOString() : 'Session',
                secure: cookie.secure,
                httpOnly: cookie.httpOnly,
                sameSite: cookie.sameSite || 'Lax'
            }, null, 2);
            copyToClipboard(cookieInfo, 'All cookie info copied!');
        });

        return cookieItem;
    }

    // --- Helper Functions ---
    function updateSearchPlaceholder() {
        if (!searchInput) return;
        if (activeTab === 'current') {
            searchInput.placeholder = `Search cookie names in ${currentDomain}...`;
        } else {
            searchInput.placeholder = 'Search all cookies (name, value, domain)...';
        }
    }

    function updateInfoBar() {
        if (!infoTitleElement || !cookieCountElement) return;
        if (activeTab === 'current') {
            const domainCookiesCount = filteredCookies.length;
            infoTitleElement.textContent = currentDomain || 'Current Tab';
            cookieCountElement.textContent = `(${domainCookiesCount} cookie${domainCookiesCount !== 1 ? 's' : ''})`;
        } else {
            const allFilteredCount = filteredCookies.length;
            infoTitleElement.textContent = 'All Domains';
            cookieCountElement.textContent = `(${allFilteredCount} cookie${allFilteredCount !== 1 ? 's' : ''})`;
        }
    }

    function handlePagination(type, direction) {
        const isCurrent = type === 'current';
        let currentPage = isCurrent ? currentDomainCurrentPage : allDomainsCurrentPage;
        const items = isCurrent
            ? filteredCookies
            : sortCookies(filteredCookies);
        const totalPages = getTotalPages(items.length);

        currentPage += direction;

        if (currentPage >= 1 && currentPage <= totalPages) {
            if (isCurrent) {
                currentDomainCurrentPage = currentPage;
                renderCurrentDomainCookies();
            } else {
                allDomainsCurrentPage = currentPage;
                renderAllDomainsCookies();
            }
        }
    }

    function updatePagination(type, currentPage, totalPages) {
        const info = document.getElementById(`${type}-page-info`);
        const prevBtn = document.getElementById(`${type}-prev-page`);
        const nextBtn = document.getElementById(`${type}-next-page`);

        if (!info || !prevBtn || !nextBtn) return;

        info.textContent = `Page ${currentPage} of ${totalPages}`;
        prevBtn.disabled = currentPage <= 1;
        nextBtn.disabled = currentPage >= totalPages || totalPages <= 1;

        const paginationContainer = document.getElementById(`${type}-domain-pagination`);
        if (paginationContainer) {
            paginationContainer.style.display = totalPages > 1 ? 'flex' : 'none';
        }
    }

    function getTotalPages(itemCount) {
        return Math.max(1, Math.ceil(itemCount / cookiesPerPage));
    }

    function getCurrentDomainPaginatedItems() {
        const totalPages = getTotalPages(filteredCookies.length);
        if (currentDomainCurrentPage > totalPages) currentDomainCurrentPage = totalPages;
        if (currentDomainCurrentPage < 1) currentDomainCurrentPage = 1;

        const startIndex = (currentDomainCurrentPage - 1) * cookiesPerPage;
        const endIndex = Math.min(startIndex + cookiesPerPage, filteredCookies.length);
        return filteredCookies.slice(startIndex, endIndex);
    }

    function sortCookies(cookiesToSort) {
        return cookiesToSort.sort((a, b) => {
            const aKey = `${a.domain}:${a.name}`;
            const bKey = `${b.domain}:${b.name}`;
            const aIsPinned = pinnedCookies[aKey] || false;
            const bIsPinned = pinnedCookies[bKey] || false;

            if (aIsPinned && !bIsPinned) return -1;
            if (!aIsPinned && bIsPinned) return 1;

            // Ensure domain exists before comparing
            const domainA = a.domain || '';
            const domainB = b.domain || '';
            const domainCompare = domainA.localeCompare(domainB);
            if (domainCompare !== 0) return domainCompare;

            return a.name.localeCompare(b.name);
        });
    }

    function groupCookiesByDomain(cookiesToGroup) {
        return cookiesToGroup.reduce((acc, cookie) => {
            const domain = cookie.domain || 'Unknown Domain';
            if (!acc[domain]) {
                acc[domain] = [];
            }
            acc[domain].push(cookie);
            return acc;
        }, {});
    }

    function togglePinCookie(cookie) {
        if (!cookie || !cookie.domain || !cookie.name) return;
        const key = `${cookie.domain}:${cookie.name}`;
        if (pinnedCookies[key]) {
            delete pinnedCookies[key];
        } else {
            pinnedCookies[key] = true;
        }
        savePinnedCookies();
        filterAndRender();
    }

    function loadPinnedCookies() {
        try {
            const saved = localStorage.getItem('pinnedCookies');
            pinnedCookies = saved ? JSON.parse(saved) : {};
        } catch (e) {
            console.error('Error loading pinned cookies:', e);
            pinnedCookies = {};
        }
    }

    function savePinnedCookies() {
        try {
            localStorage.setItem('pinnedCookies', JSON.stringify(pinnedCookies));
        } catch (e) {
            console.error('Error saving pinned cookies:', e);
        }
    }

    function copyToClipboard(text, message) {
        navigator.clipboard.writeText(text).then(() => {
            showCopiedMessage(message);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            showCopiedMessage('Failed to copy!');
        });
    }

    function showCopiedMessage(message) {
        let msgElement = document.querySelector('.copied-message');
        if (!msgElement) {
            msgElement = document.createElement('div');
            msgElement.className = 'copied-message';
            // Append to body instead of container to ensure visibility over modal
            document.body.appendChild(msgElement);
        }

        msgElement.textContent = message;
        msgElement.classList.add('show');

        if (msgElement.timeoutId) {
            clearTimeout(msgElement.timeoutId);
        }

        msgElement.timeoutId = setTimeout(() => {
            if (msgElement) { // Check if element still exists
                msgElement.classList.remove('show');
                // Optionally remove the element after fade out
                // setTimeout(() => { if(msgElement.parentNode) msgElement.parentNode.removeChild(msgElement); }, 300);
            }
            msgElement.timeoutId = null;
        }, 2500); // Slightly longer duration
    }

     function escapeHtml(text) {
        if (typeof text !== 'string') return String(text); // Ensure it's a string
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // --- Feature 2 Helper Functions ---
    function deriveUrl(cookie) {
        if (!cookie || !cookie.domain) {
            throw new Error("Cannot derive URL without cookie domain.");
        }
        const scheme = cookie.secure ? 'https://' : 'http://';
        const cleanDomain = cookie.domain.startsWith('.') ? cookie.domain.substring(1) : cookie.domain;
        const cleanPath = cookie.path && cookie.path.startsWith('/') ? cookie.path : '/' + (cookie.path || '');
        // Basic validation to prevent obviously invalid URLs like http://http://...
        if (cleanDomain.includes('://')) {
            throw new Error(`Invalid domain format for URL derivation: ${cookie.domain}`);
        }
        return scheme + cleanDomain + cleanPath;
    }

   function parseDateToUnixSeconds(dateString) {
        if (!dateString) {
            return null;
        }
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) { // Check if date is valid
               return 'invalid';
            }
            return Math.floor(date.getTime() / 1000);
        } catch (e) {
            console.error("Error parsing date:", dateString, e);
            return 'invalid';
        }
   }

    // --- Feature 2 Cookie Modal Functions ---
    function showCookieModal() {
        if (!cookieEditModal || !cookieFormError) return;
        cookieFormError.textContent = '';
        cookieEditModal.style.display = 'block';
    }

    function hideCookieModal() {
        if (!cookieEditModal || !cookieForm) return;
        cookieEditModal.style.display = 'none';
        cookieForm.reset();
        cookieFormStoreId.value = '';
    }

    function showEditCookieModal(cookie) {
        if (!cookieModalTitle || !cookieForm || !cookieFormName || !cookieFormValue || !cookieFormDomain || !cookieFormPath || !cookieFormExpirationDate || !cookieFormSecure || !cookieFormHttpOnly || !cookieFormSameSite || !cookieFormStoreId) return; // Safety check

        cookieModalTitle.textContent = 'Edit Cookie';
        cookieFormStoreId.value = cookie.storeId || '';

        cookieFormName.value = cookie.name;
        cookieFormValue.value = cookie.value;
        cookieFormDomain.value = cookie.domain || '';
        cookieFormPath.value = cookie.path || '/';
        cookieFormSecure.checked = cookie.secure || false;
        cookieFormHttpOnly.checked = cookie.httpOnly || false;
        cookieFormSameSite.value = cookie.sameSite || 'lax';

        if (cookie.expirationDate) {
            try {
                const date = new Date(cookie.expirationDate * 1000);
                 if (isNaN(date.getTime())) throw new Error("Invalid date from timestamp");
                // Format YYYY-MM-DDTHH:mm for datetime-local
                const offset = date.getTimezoneOffset() * 60000; // Offset in milliseconds
                const localDate = new Date(date.getTime() - offset);
                cookieFormExpirationDate.value = localDate.toISOString().slice(0, 16);
            } catch (e) {
                console.error("Error formatting expiration date:", cookie.expirationDate, e);
                cookieFormExpirationDate.value = '';
            }
        } else {
            cookieFormExpirationDate.value = '';
        }

        showCookieModal();
    }

    function showAddCookieModal() {
        if (!cookieModalTitle || !cookieForm || !cookieFormDomain || !cookieFormPath || !cookieFormSameSite || !cookieFormSecure || !cookieFormStoreId) return; // Safety check

        cookieModalTitle.textContent = 'Add New Cookie';
        cookieForm.reset();
        cookieFormStoreId.value = '';
        if (currentDomain && !['chrome', 'about', 'Invalid URL', 'Empty Tab', 'N/A', 'Local File'].includes(currentDomain)) {
            cookieFormDomain.value = currentDomain.startsWith('.') ? currentDomain : '.' + currentDomain; // Suggest leading dot
            cookieFormPath.value = '/';
        } else {
             cookieFormDomain.value = '';
             cookieFormPath.value = '/';
        }
        cookieFormSameSite.value = 'lax';
        cookieFormSecure.checked = currentTabUrl.startsWith('https');
        showCookieModal();
    }

      async function handleSaveCookie(event) {
          event.preventDefault();
          if(!cookieFormError || !cookieFormName || !cookieFormValue || !cookieFormDomain || !cookieFormPath || !cookieFormExpirationDate || !cookieFormSecure || !cookieFormHttpOnly || !cookieFormSameSite || !cookieFormStoreId) return; // Safety check

          cookieFormError.textContent = '';

          const cookieDetails = {
              name: cookieFormName.value.trim(),
              value: cookieFormValue.value,
              domain: cookieFormDomain.value.trim() || undefined,
              path: cookieFormPath.value.trim() || '/',
              secure: cookieFormSecure.checked,
              httpOnly: cookieFormHttpOnly.checked,
              sameSite: cookieFormSameSite.value,
              storeId: cookieFormStoreId.value || undefined
          };

          if (!cookieDetails.name) {
              cookieFormError.textContent = 'Cookie name is required.';
              return;
          }
          if (!cookieDetails.domain) {
              if (currentDomain && !['chrome', 'about', 'Invalid URL', 'Empty Tab', 'N/A', 'Local File'].includes(currentDomain)) {
                   cookieDetails.domain = currentDomain.startsWith('.') ? currentDomain : '.' + currentDomain;
                   cookieFormDomain.value = cookieDetails.domain;
              } else {
                   cookieFormError.textContent = 'Cookie domain is required.';
                   return;
              }
          }

          const expirationTimestamp = parseDateToUnixSeconds(cookieFormExpirationDate.value);
          if (expirationTimestamp === 'invalid') {
              cookieFormError.textContent = 'Invalid expiration date format.';
              return;
          }
          if (expirationTimestamp !== null) {
              // Add check: Expiration date must be in the future
               if (expirationTimestamp * 1000 <= Date.now()) {
                   cookieFormError.textContent = 'Expiration date must be in the future.';
                   return;
               }
              cookieDetails.expirationDate = expirationTimestamp;
          }

          try {
              cookieDetails.url = deriveUrl({
                  domain: cookieDetails.domain,
                  path: cookieDetails.path,
                  secure: cookieDetails.secure
              });
          } catch (e) {
               cookieFormError.textContent = `Error deriving URL: ${e.message}`;
               return;
          }

          console.log("Setting cookie with details:", cookieDetails);

          try {
              const setCookie = await chrome.cookies.set(cookieDetails);
              if (setCookie === null) {
                   console.error("chrome.cookies.set returned null. Details:", cookieDetails);
                   const error = chrome.runtime.lastError;
                   cookieFormError.textContent = `Failed to set cookie. ${error ? error.message : 'Check domain/path/flags validity.'}`;
              } else {
                  console.log("Cookie set successfully:", setCookie);
                  hideCookieModal();
                  showCopiedMessage(`Cookie "${setCookie.name}" saved successfully!`);
                  await fetchCookies();
              }
          } catch (error) {
              console.error("Error setting cookie:", error, cookieDetails);
              const lastError = chrome.runtime.lastError;
              cookieFormError.textContent = `Error: ${error.message || (lastError ? lastError.message : 'Unknown error')}`;
          }
      }

    // --- Feature 2 Cookie CRUD Functions ---
    async function handleDeleteCookie(cookie) {
        if (!cookie || !cookie.name || !cookie.domain) {
            console.error("Invalid cookie object passed to handleDeleteCookie", cookie);
            return;
        }

        const confirmation = confirm(`Are you sure you want to delete the cookie "${cookie.name}" from domain "${cookie.domain}"?`);
        if (!confirmation) return;

        try {
            const url = deriveUrl(cookie);
            console.log(`Removing cookie: Name=${cookie.name}, URL=${url}, StoreID=${cookie.storeId}`);
            const removedDetails = await chrome.cookies.remove({
                url: url,
                name: cookie.name,
                storeId: cookie.storeId
            });

            if (removedDetails === null) {
                console.error("chrome.cookies.remove returned null.", cookie, chrome.runtime.lastError);
                showCopiedMessage(`Failed to remove cookie. ${chrome.runtime.lastError ? chrome.runtime.lastError.message : 'Maybe it was already deleted?'}`);
            } else {
                console.log("Cookie removed successfully:", removedDetails);
                showCopiedMessage(`Cookie "${removedDetails.name}" deleted.`);
                const key = `${cookie.domain}:${cookie.name}`;
                if (pinnedCookies[key]) {
                    delete pinnedCookies[key];
                    savePinnedCookies();
                }
                await fetchCookies();
            }
        } catch (error) {
            console.error("Error removing cookie:", error, cookie, chrome.runtime.lastError);
            showCopiedMessage(`Error deleting cookie: ${error.message || (chrome.runtime.lastError ? chrome.runtime.lastError.message : 'Unknown error')}`);
        }
    }

    async function handleBulkDelete(type) {
        let cookiesToDelete = [];
        let message = '';
        const targetList = filteredCookies; // Always operate on filtered list

        switch (type) {
            case 'filtered':
                cookiesToDelete = [...targetList];
                message = `Delete all ${cookiesToDelete.length} currently filtered cookies?`;
                break;
            case 'session':
                cookiesToDelete = targetList.filter(c => !c.expirationDate);
                message = `Delete all ${cookiesToDelete.length} session cookies within the current filter?`;
                break;
            case 'nonpinned':
                cookiesToDelete = targetList.filter(c => !pinnedCookies[`${c.domain}:${c.name}`]);
                message = `Delete all ${cookiesToDelete.length} non-pinned cookies within the current filter?`;
                break;
            default: return;
        }

        if (cookiesToDelete.length === 0) {
            showCopiedMessage("No cookies match the criteria for deletion.");
            return;
        }

        const confirmation = confirm(`BULK ACTION: ${message}`);
        if (!confirmation) return;

        showCopiedMessage(`Deleting ${cookiesToDelete.length} cookies...`);

        let successCount = 0;
        let failCount = 0;
        let pinnedChanged = false;

        const promises = cookiesToDelete.map(cookie =>
            chrome.cookies.remove({
                url: deriveUrl(cookie),
                name: cookie.name,
                storeId: cookie.storeId
            }).then(details => {
                if (details !== null) {
                    successCount++;
                     const key = `${cookie.domain}:${cookie.name}`;
                     if (pinnedCookies[key]) {
                         delete pinnedCookies[key];
                         pinnedChanged = true;
                     }
                } else {
                    failCount++;
                    console.warn("Failed to remove cookie (returned null):", cookie, chrome.runtime.lastError);
                }
            }).catch(error => {
                failCount++;
                console.error("Error removing cookie during bulk delete:", error, cookie, chrome.runtime.lastError);
            })
        );

        await Promise.allSettled(promises);

        if (failCount > 0) {
           showCopiedMessage(`Bulk delete finished: ${successCount} succeeded, ${failCount} failed.`);
        } else {
            showCopiedMessage(`Bulk delete finished: ${successCount} cookies deleted.`);
        }

        if (pinnedChanged) {
           savePinnedCookies();
        }

        await fetchCookies();
    }

    // --- Feature 2 Import/Export Functions ---
    function handleExport(type) {
        let cookiesToExport = [];
        let filename = 'cookies.json';

        switch (type) {
            case 'all':
                cookiesToExport = [...allCookiesMaster];
                filename = 'all_cookies.json';
                break;
            case 'filtered':
                cookiesToExport = [...filteredCookies];
                filename = 'filtered_cookies.json';
                break;
            case 'domain':
                cookiesToExport = allCookiesMaster.filter(cookie =>
                    currentDomain && cookie.domain && cookie.domain.includes(currentDomain)
                );
                 filename = `${currentDomain}_cookies.json`.replace(/[^a-z0-9_.-]/gi, '_'); // Sanitize filename
                break;
            default: return;
        }

        if (cookiesToExport.length === 0) {
            showCopiedMessage("No cookies to export for this selection.");
            return;
        }

        const exportData = cookiesToExport.map(c => ({
             name: c.name,
             value: c.value,
             domain: c.domain,
             path: c.path,
             secure: c.secure,
             httpOnly: c.httpOnly,
             sameSite: c.sameSite,
             expirationDate: c.expirationDate,
             storeId: c.storeId
        }));

        const jsonString = JSON.stringify(exportData, null, 2);
        copyToClipboard(jsonString, `${cookiesToExport.length} cookies copied to clipboard as JSON.`);

        // Optional: Download (Needs "downloads" permission)
        /*
        try {
            const blob = new Blob([jsonString], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            chrome.downloads.download({ url: url, filename: filename, saveAs: true }, (id) => {
                URL.revokeObjectURL(url);
                if (chrome.runtime.lastError) console.error("Download failed:", chrome.runtime.lastError);
            });
        } catch (e) { console.error("Download error:", e); }
        */
    }

    function showImportModal() {
        if (!importModal || !importJsonArea || !importError) return;
        importJsonArea.value = '';
        importError.textContent = '';
        importModal.style.display = 'block';
    }

    function hideImportModal() {
        if (!importModal) return;
        importModal.style.display = 'none';
    }

    async function handleImport() {
        if (!importJsonArea || !importError) return;
        const jsonString = importJsonArea.value.trim();
        importError.textContent = '';

        if (!jsonString) {
            importError.textContent = 'Please paste JSON data.';
            return;
        }

        let cookiesToImport = [];
        try {
            cookiesToImport = JSON.parse(jsonString);
            if (!Array.isArray(cookiesToImport)) throw new Error("Input must be a JSON array.");
        } catch (e) {
            console.error("Error parsing import JSON:", e);
            importError.textContent = `Invalid JSON: ${e.message}`;
            return;
        }

        if (cookiesToImport.length === 0) {
            showCopiedMessage("No cookies found in the provided JSON.");
            hideImportModal();
            return;
        }

         const confirmation = confirm(`You are about to import ${cookiesToImport.length} cookies. This might overwrite existing cookies. Continue?`);
         if (!confirmation) return;

        showCopiedMessage(`Importing ${cookiesToImport.length} cookies...`);
        hideImportModal();

        let successCount = 0;
        let failCount = 0;

        const promises = cookiesToImport.map(cookie => {
            if (!cookie || typeof cookie.name !== 'string' || typeof cookie.value !== 'string' || typeof cookie.domain !== 'string') {
                console.warn("Skipping invalid cookie object during import:", cookie);
                failCount++;
                return Promise.resolve();
            }

            const cookieDetails = {
                name: cookie.name,
                value: cookie.value,
                domain: cookie.domain,
                path: cookie.path || '/',
                secure: cookie.secure || false,
                httpOnly: cookie.httpOnly || false,
                sameSite: cookie.sameSite || 'lax',
                storeId: cookie.storeId,
                expirationDate: typeof cookie.expirationDate === 'number' && cookie.expirationDate * 1000 > Date.now() ? cookie.expirationDate : undefined // Only set future expiration
            };

            try {
                cookieDetails.url = deriveUrl(cookieDetails);
            } catch(e) {
                console.warn("Skipping cookie due to URL derivation error:", e.message, cookie);
                failCount++;
                return Promise.resolve();
            }

            return chrome.cookies.set(cookieDetails)
                .then(setCookie => {
                    if (setCookie === null) {
                        failCount++;
                        console.warn("Failed to import cookie (set returned null):", cookie, chrome.runtime.lastError);
                    } else {
                        successCount++;
                    }
                })
                .catch(error => {
                    failCount++;
                    console.error("Error importing cookie:", error, cookie, chrome.runtime.lastError);
                });
        });

        await Promise.allSettled(promises);

        if (failCount > 0) {
            showCopiedMessage(`Import finished: ${successCount} succeeded, ${failCount} failed.`);
        } else {
            showCopiedMessage(`Import finished: ${successCount} cookies imported successfully.`);
        }

        await fetchCookies();
    }

  }); // End DOMContentLoaded
