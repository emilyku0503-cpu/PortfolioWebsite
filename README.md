# Portfolio project management

Projects are registered once in [`projects.js`](./projects.js). The homepage, 3D Art page, 2D Art page, and project detail pages all use this dataset to render their content.

## Add a project

1. Copy the project's thumbnail and detail media into `assets/images/`. Thumbnails remain images; project `heroImage` and `images` entries can use PNG, JPG, JPEG, WebP, GIF, MP4, or WebM files.
2. Add one entry to the `window.portfolioProjects` array in `projects.js`. Follow the commented template at the bottom of that file:

   ```js
   {
       id: 'my-project',
       title: 'Project title',
       subtitle: 'Project subtitle',
       date: '2026.11',
       category: '2d-art',
       subcategory: 'uiux',
       description: 'A short description of the project.',
       thumbnail: 'assets/images/my-project.png',
       heroImage: 'assets/images/my-project-hero.png',
       role: 'Your role',
       projectType: 'Project type',
       software: ['Application one', 'Application two'],
       skills: ['Skill one', 'Skill two'],
       sections: [
           {
               title: 'Environment',
               description: '',
               images: [
                   {
                       src: 'assets/images/my-project-environment-1.png',
                       caption: 'Environment overview'
                   },
                   'assets/images/my-project-environment-2.png'
               ]
           },
           {
               title: 'Technical Breakdown',
               description: 'Optional section description.',
               images: ['assets/images/my-project-breakdown.mp4']
           }
       ],
       galleryTitle: 'Production',
       images: [
           'assets/images/my-project-detail-1.png',
           'assets/images/my-project-detail-2.png'
       ]
   }
   ```

3. Use a unique, URL-friendly `id`. It becomes the project detail URL, for example `project.html?project=my-project`.
4. Choose one supported category/subcategory pair:
   - `3d-art`: `environment`, `modeling`, or `etc`
   - `2d-art`: `illustration`, `uiux`, `animation`, or `etc`
5. Confirm that the thumbnail and every gallery image path exists. The first matching entry appears first in its grids.

The project will then appear automatically on the homepage and its matching art page. Homepage category filters use the main category; art page filters use the subcategory. The detail page uses `id`, `title`, `date`, `description`, and `images`.

Add a `sections` array to give the detail page multiple titled galleries. Each section can have a `title`, optional `description`, and an `images` array containing supported image or video paths. Media entries can be strings or objects with a `src` and optional `caption`, for example `{ src: 'assets/images/modeling.png', caption: 'Wireframe & Topology' }`. Captions display above their media, and string and object entries can be mixed in either the section `images` array or legacy project `images` array. Sections render in array order; add, remove, rename, or reorder them in `projects.js`. A non-empty `sections` array replaces the legacy `galleryTitle`/`images` gallery. If it is omitted or empty, those legacy fields continue to render as one gallery.

## Project detail fields

The shared `project.html` page reads these optional fields from each project entry:

- `subtitle`: displayed before the formatted date.
- `heroImage`: optional large header image; defaults to `thumbnail` when omitted or empty.
- `role` and `projectType`: text values; empty values display as an em dash.
- `software` and `skills`: arrays of strings; empty arrays display as an em dash.
- `galleryTitle`: optional heading above the image gallery.
- `sections`: optional ordered array of gallery sections, each with a `title`, optional `description`, and media `images`. Empty descriptions and galleries are omitted.
- `date`: keep the source date in `YYYY.MM` or `YYYY.MM.DD` format. It is formatted for display without changing the stored value.
- `description` and `images`: displayed as the overview and responsive image gallery.

The information grid always displays all four fields in a two-column layout. Empty metadata values display as an em dash. The back arrow returns to the previous portfolio view when available, preserving its selected filter; direct visits fall back to the project's 3D Art or 2D Art page.

For project detail media, add image or video file paths directly to `heroImage` or the `images` array. The file extension determines whether the detail page renders an image or video. Videos play muted, inline, and on loop, with controls available to visitors; they keep their source aspect ratio in the existing responsive layout.

## Edit a project

Find its entry by `id` in `projects.js` and update the desired values. Keep the ID unchanged if existing project links should continue to work. Use an empty string for `date` when the date should not be displayed.

## Remove a project

Remove its entire object from `window.portfolioProjects` and remove its images from `assets/images/` only if no other project uses them. Its cards will disappear from the homepage and category pages, and its detail URL will show a not-found message.
