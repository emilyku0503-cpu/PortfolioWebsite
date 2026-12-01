const projects = window.portfolioProjects;

const normalizeProjectValues = (value) => {
    const values = Array.isArray(value) ? value : [value];
    return values
        .filter((entry) => typeof entry === 'string' && entry.trim())
        .map((entry) => entry.trim().toLowerCase());
};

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

const renderProjectSections = (project, container) => {
    const sections = Array.isArray(project.sections) && project.sections.length > 0
        ? project.sections
        : [{ title: project.galleryTitle, images: project.images }];

    sections.forEach((section, sectionIndex) => {
        const mediaItems = Array.isArray(section.images) ? section.images : [];
        const sectionDescription = typeof section.description === 'string'
            ? section.description.trim()
            : '';
        const sectionTitle = typeof section.title === 'string' ? section.title.trim() : '';

        if (!sectionTitle && !sectionDescription && mediaItems.length === 0) {
            return;
        }

        const production = document.createElement('section');
        production.className = 'project-production';
        production.setAttribute('aria-label', sectionTitle || `Project section ${sectionIndex + 1}`);

        if (sectionTitle) {
            const heading = document.createElement('h2');
            heading.className = 'project-section-title';
            heading.textContent = sectionTitle;
            production.append(heading);
        }

        if (sectionDescription) {
            const description = document.createElement('p');
            description.className = 'project-section-description';
            description.textContent = sectionDescription;
            production.append(description);
        }

        if (mediaItems.length > 0) {
            const gallery = document.createElement('div');
            gallery.className = 'project-gallery';
            gallery.setAttribute('aria-label', `${sectionTitle || 'Project'} gallery`);

            mediaItems.forEach((mediaEntry, mediaIndex) => {
                const mediaSrc = typeof mediaEntry === 'string' ? mediaEntry : mediaEntry?.src;
                if (typeof mediaSrc !== 'string' || !mediaSrc.trim()) {
                    return;
                }

                const captionText = typeof mediaEntry === 'object' && mediaEntry !== null &&
                    typeof mediaEntry.caption === 'string'
                    ? mediaEntry.caption.trim()
                    : '';
                const mediaType = /\.(mp4|webm)(?:[?#].*)?$/i.test(mediaSrc) ? 'video' : 'image';
                const media = createProjectMedia(
                    mediaSrc,
                    'project-image',
                    `${project.title} ${mediaType} ${mediaIndex + 1}`
                );
                const galleryItem = document.createElement('div');
                galleryItem.className = 'project-gallery-item';
                if (captionText) {
                    const caption = document.createElement('p');
                    caption.className = 'project-image-caption';
                    caption.textContent = captionText;
                    galleryItem.append(caption);
                }
                galleryItem.append(media);
                gallery.append(galleryItem);
            });
            production.append(gallery);
        }

        container.append(production);
    });
};

const createProjectCard = (project, gridType) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.categories = JSON.stringify(normalizeProjectValues(project.category));

    if (gridType !== 'all') {
        card.dataset.subcategories = JSON.stringify(normalizeProjectValues(project.subcategory));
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
        gridType === 'all' || normalizeProjectValues(project.category).includes(gridType)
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
const projectCards = document.querySelectorAll('.page-home .project-card[data-categories]');

const setProjectFilter = (category) => {
    filterButtons.forEach((button) => {
        const isActive = button.dataset.filter === category;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
        const categories = JSON.parse(card.dataset.categories);
        card.hidden = category !== 'all' && !categories.includes(category);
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
const artProjectCards = artPage ? artPage.querySelectorAll('.project-card[data-subcategories]') : [];
const artEmptyState = artPage ? artPage.querySelector('.art-empty-state') : null;
let activeArtFilter = null;

const availableArtSubcategories = new Set(
    [...artProjectCards].flatMap((card) => JSON.parse(card.dataset.subcategories))
);
artFilterButtons.forEach((button) => {
    button.hidden = !availableArtSubcategories.has(button.dataset.artFilter.toLowerCase());
});

const updateArtFilter = () => {
    artFilterButtons.forEach((button) => {
        const isActive = button.dataset.artFilter === activeArtFilter;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    let visibleProjects = 0;
    artProjectCards.forEach((card) => {
        const subcategories = JSON.parse(card.dataset.subcategories);
        const isVisible = !activeArtFilter || subcategories.includes(activeArtFilter);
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
    if ([...artFilterButtons].some((button) =>
        !button.hidden && button.dataset.artFilter.toLowerCase() === requestedSubcategory?.toLowerCase()
    )) {
        activeArtFilter = requestedSubcategory.toLowerCase();
    }
    updateArtFilter();
}

const projectTitle = document.getElementById('project-title');
const projectDate = document.querySelector('.project-date');
const projectDescription = document.querySelector('.project-description');
const projectGalleries = document.getElementById('project-galleries');

if (projectTitle && projectDate && projectDescription && projectGalleries) {
    const projectId = new URLSearchParams(window.location.search).get('project') || 'cafe';
    const project = projects.find((entry) => entry.id === projectId);
    const projectDetail = document.querySelector('.project-detail');
    const backLink = document.querySelector('.back-link');
    const projectSubtitle = document.querySelector('.project-subtitle');
    const metaSeparator = document.querySelector('.project-meta-separator');
    const heroImage = document.getElementById('project-hero-image');
    const overview = document.getElementById('project-overview');
    const attributes = document.getElementById('project-attributes');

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

        renderProjectSections(project, projectGalleries);

        const fallbackPage = normalizeProjectValues(project.category).includes('2d-art')
            ? '2d-art.html'
            : '3d-art.html';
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
        projectGalleries.hidden = true;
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
