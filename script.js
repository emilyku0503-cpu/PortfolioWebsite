const projects = window.portfolioProjects;

const createProjectMedia = (src, className, label) => {
    const extension = new URL(src, window.location.href).pathname.split('.').pop().toLowerCase();
    const isVideo = ['mp4', 'webm'].includes(extension);
    const media = document.createElement(isVideo ? 'video' : 'img');
    media.className = className;

    if (isVideo) {
        media.autoplay = true;
        media.loop = true;
        media.muted = true;
        media.playsInline = true;
        media.controls = true;
        media.setAttribute('aria-label', label);
    } else {
        media.alt = label;
    }

    media.src = src;
    return media;
};

const createProjectCard = (project, gridType) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.category = project.category;

    if (gridType !== 'all') {
        card.dataset.subcategory = project.subcategory;
    }

    const link = document.createElement('a');
    link.className = 'card-content';
    link.href = `project.html?project=${encodeURIComponent(project.id)}`;
    link.addEventListener('click', () => {
        sessionStorage.setItem(`portfolio:return:${project.id}`, window.location.href);
    });

    const image = document.createElement('img');
    image.className = 'card-image';
    image.dataset.projectImage = project.id;
    image.src = project.thumbnail;
    image.alt = project.title;

    const dim = document.createElement('span');
    dim.className = 'card-dim';
    dim.setAttribute('aria-hidden', 'true');

    const title = document.createElement('span');
    title.className = 'card-title';
    title.dataset.projectTitle = project.id;
    title.textContent = project.title;

    link.append(image, dim, title);
    card.append(link);
    return card;
};

document.querySelectorAll('[data-project-grid]').forEach((grid) => {
    const gridType = grid.dataset.projectGrid;
    const matchingProjects = projects.filter((project) =>
        gridType === 'all' || project.category === gridType
    );

    matchingProjects.forEach((project) => {
        grid.append(createProjectCard(project, gridType));
    });

    const page = grid.closest('.page');
    const emptyState = page ? page.querySelector('.art-empty-state') : null;
    if (emptyState) {
        emptyState.hidden = matchingProjects.length > 0;
    }
});

const filterButtons = document.querySelectorAll('.page-home [data-filter]');
const projectCards = document.querySelectorAll('.page-home .project-card[data-category]');

const setProjectFilter = (category) => {
    filterButtons.forEach((button) => {
        const isActive = button.dataset.filter === category;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
        card.hidden = category !== 'all' && card.dataset.category !== category;
    });
};

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const category = button.dataset.filter;
        setProjectFilter(category);

        const url = new URL(window.location.href);
        if (category === 'all') {
            url.searchParams.delete('filter');
        } else {
            url.searchParams.set('filter', category);
        }
        window.history.replaceState(window.history.state, '', url);
    });
});

if (filterButtons.length > 0) {
    const requestedFilter = new URLSearchParams(window.location.search).get('filter');
    const availableFilters = ['all', '3d-art', '2d-art'];
    setProjectFilter(availableFilters.includes(requestedFilter) ? requestedFilter : 'all');
}

const artPage = document.querySelector('.page-3d-art, .page-2d-art');
const artFilterButtons = artPage ? artPage.querySelectorAll('[data-art-filter]') : [];
const artProjectCards = artPage ? artPage.querySelectorAll('.project-card[data-subcategory]') : [];
const artEmptyState = artPage ? artPage.querySelector('.art-empty-state') : null;
let activeArtFilter = null;

const updateArtFilter = () => {
    artFilterButtons.forEach((button) => {
        const isActive = button.dataset.artFilter === activeArtFilter;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    let visibleProjects = 0;
    artProjectCards.forEach((card) => {
        const isVisible = !activeArtFilter || card.dataset.subcategory === activeArtFilter;
        card.hidden = !isVisible;
        if (isVisible) {
            visibleProjects += 1;
        }
    });

    if (artEmptyState) {
        artEmptyState.hidden = visibleProjects > 0;
    }
};

artFilterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        activeArtFilter = activeArtFilter === button.dataset.artFilter ? null : button.dataset.artFilter;
        updateArtFilter();

        const url = new URL(window.location.href);
        if (activeArtFilter) {
            url.searchParams.set('subcategory', activeArtFilter);
        } else {
            url.searchParams.delete('subcategory');
        }
        window.history.replaceState(window.history.state, '', url);
    });
});

if (artFilterButtons.length > 0) {
    const requestedSubcategory = new URLSearchParams(window.location.search).get('subcategory');
    if ([...artFilterButtons].some((button) => button.dataset.artFilter === requestedSubcategory)) {
        activeArtFilter = requestedSubcategory;
    }
    updateArtFilter();
}

const projectTitle = document.getElementById('project-title');
const projectDate = document.querySelector('.project-date');
const projectDescription = document.querySelector('.project-description');
const projectGallery = document.getElementById('project-gallery');

if (projectTitle && projectDate && projectDescription && projectGallery) {
    const projectId = new URLSearchParams(window.location.search).get('project') || 'cafe';
    const project = projects.find((entry) => entry.id === projectId);
    const projectDetail = document.querySelector('.project-detail');
    const backLink = document.querySelector('.back-link');
    const projectSubtitle = document.querySelector('.project-subtitle');
    const metaSeparator = document.querySelector('.project-meta-separator');
    const heroImage = document.getElementById('project-hero-image');
    const overview = document.getElementById('project-overview');
    const attributes = document.getElementById('project-attributes');
    const production = document.querySelector('.project-production');
    const galleryTitle = document.querySelector('[data-project-field="galleryTitle"]');

    if (project) {
        projectTitle.textContent = project.title;
        const subtitle = project.subtitle || '';
        const formattedDate = formatProjectDate(project.date);
        projectSubtitle.textContent = subtitle;
        projectSubtitle.hidden = !subtitle;
        projectDate.textContent = formattedDate;
        projectDate.hidden = !formattedDate;
        metaSeparator.hidden = !subtitle || !formattedDate;
        if (formattedDate) {
            projectDate.dateTime = normalizeProjectDate(project.date);
        }

        projectDescription.textContent = project.description;
        document.title = `${project.title} | Portfolio`;

        const heroMedia = createProjectMedia(
            project.heroImage || project.thumbnail,
            'project-hero-image',
            project.title
        );
        heroMedia.id = 'project-hero-image';
        heroImage.replaceWith(heroMedia);

        const attributeValues = {
            role: project.role,
            projectType: project.projectType,
            software: project.software,
            skills: project.skills
        };
        Object.entries(attributeValues).forEach(([field, value]) => {
            const container = document.querySelector(`[data-project-attribute="${field}"]`);
            const valueElement = container.querySelector(`[data-project-field="${field}"]`);
            const values = (Array.isArray(value) ? value : [value])
                .filter((entry) => typeof entry === 'string' && entry.trim())
                .map((entry) => entry.trim());
            valueElement.textContent = values.length > 0 ? values.join(', ') : '—';
        });

        overview.hidden = !project.description;
        projectDescription.hidden = !project.description;

        const productionTitle = project.galleryTitle || '';
        galleryTitle.textContent = productionTitle;
        galleryTitle.hidden = !productionTitle;
        const images = Array.isArray(project.images) ? project.images : [];
        production.hidden = images.length === 0;

        images.forEach((mediaSrc, index) => {
            const media = createProjectMedia(
                mediaSrc,
                'project-image',
                `${project.title} ${mediaSrc.match(/\.(mp4|webm)(?:[?#].*)?$/i) ? 'video' : 'image'} ${index + 1}`
            );
            projectGallery.append(media);
        });

        const fallbackPage = project.category === '2d-art' ? '2d-art.html' : '3d-art.html';
        backLink.href = fallbackPage;
        const savedReturnUrl = sessionStorage.getItem(`portfolio:return:${project.id}`);
        if (savedReturnUrl) {
            sessionStorage.removeItem(`portfolio:return:${project.id}`);
        }
        const referrer = document.referrer ? new URL(document.referrer) : null;
        const portfolioPages = ['/index.html', '/3d-art.html', '/2d-art.html'];
        const isPortfolioUrl = (url) => url &&
            url.protocol === window.location.protocol &&
            url.host === window.location.host &&
            portfolioPages.some((path) => url.pathname.endsWith(path));
        const returnUrl = savedReturnUrl ? new URL(savedReturnUrl) : null;
        const portfolioReturn = isPortfolioUrl(returnUrl) ? returnUrl : referrer;

        if (isPortfolioUrl(portfolioReturn)) {
            backLink.href = portfolioReturn.href;
        }
    } else {
        projectTitle.textContent = 'Project not found';
        projectDate.hidden = true;
        projectDescription.textContent = 'This project is unavailable or the link is invalid.';
        projectDetail.querySelector('.project-subtitle-date').hidden = true;
        heroImage.hidden = true;
        attributes.hidden = true;
        overview.hidden = true;
        production.hidden = true;
        backLink.href = 'index.html';
        document.title = 'Project not found | Portfolio';
    }
}

function normalizeProjectDate(date) {
    const match = /^(\d{4})\.(\d{1,2})(?:\.(\d{1,2}))?$/.exec(date || '');
    if (!match) {
        return '';
    }

    const month = Number(match[2]);
    const day = match[3] ? Number(match[3]) : null;
    if (month < 1 || month > 12 || (day !== null && (day < 1 || day > 31))) {
        return '';
    }

    return `${match[1]}-${String(month).padStart(2, '0')}${day !== null ? `-${String(day).padStart(2, '0')}` : ''}`;
}

function formatProjectDate(date) {
    const normalizedDate = normalizeProjectDate(date);
    if (!normalizedDate) {
        return date || '';
    }

    const [year, month, day] = normalizedDate.split('-').map(Number);
    const dateValue = new Date(Date.UTC(year, month - 1, day || 1));
    const options = day
        ? { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }
        : { year: 'numeric', month: 'long', timeZone: 'UTC' };

    return new Intl.DateTimeFormat('en-US', options).format(dateValue);
}
