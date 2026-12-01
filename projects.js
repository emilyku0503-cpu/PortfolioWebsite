// Register each portfolio project once here. Image paths are relative to the site root.
// category: "3d-art" or "2d-art"; subcategory:
// 3D Art: "environment", "modeling", or "etc"
// 2D Art: "illustration", "uiux", "animation", or "etc"
window.portfolioProjects = [
    {
        id: 'The Odyssey : Return to Ithaca',
        title: 'The Odyssey : Return to Ithaca',
        subtitle: 'Capstone Project',
        date: '2025.12',
        category: ['2d-art', '3d-art'],
        subcategory: ['environment', 'modeling', 'illustration'],
        description: 'The Odyssey: Return to Ithaca is a third-person 3D platformer inspired by Greek mythology, following Odysseus on his journey home. Developed as a team-based capstone project, the game features stylized low-poly environments, platforming challenges, and narrative-driven exploration. My contributions include environment design, 3D modeling, texturing, character rigging, 2D illustration, UI/UX design, and real-time implementation in Unity. Throughout the project, I focused on creating a cohesive visual identity while ensuring that artistic elements support gameplay mechanics and player progression.',
        thumbnail: 'assets/images/ODT.png',
        heroImage: 'assets/images/ODT.png',
        role: '3D Artist, 2D Artist',
        projectType: 'Team-based Capstone Project',
        software: ['blender, unity, procreate, figma'],
        skills: ['3D Modeling', 'Environment Design', 'Texturing', 'Lighting', 'Animation', 'Game Implementation', '2D Illustration', 'UI/UX Design'],
        sections: [
            {
                title: 'Gameplay Screens',
                description: 'Designed the environments for Wrecked Ship and Lotus Island based on each level’s traversal principles.',
                images: [
                    'assets/images/OD1.png',
                    'assets/images/OD3.png',
                    'assets/images/OD4.png',
                    'assets/images/OD6.png'
                ]
            },
            {
                title: 'Modeling',
                description: '',
                images: [
                    {
                        src: 'assets/images/c0.png',
                        caption: 'Character Modeling'
                    },
                    {
                        src: 'assets/images/c1.png',
                        caption: 'Texturing & Shading'
                    },
                    {
                        src: 'assets/images/c2.png',
                        caption: 'Rigging'
                    },
                    {
                        src: 'assets/images/c4.png',
                        caption: 'Weight Painting'
                    },
                    {
                        src: 'assets/images/c5.png',
                        caption: 'Animation'
                    },
                ]
            },
            {
                title: '2D Art & Animation',
                description: 'Illustrated the world map and brought it to life through animated visual effects.',
                images: [
                    'assets/images/mapanim.mp4',
                ]
            },
            {
                title: '3D Modeling',
                description: 'Modeled platform assets, interactive items, and various environmental props, maintaining a consistent low-poly art style throughout the game.',
                images: [
                    {
                        src: 'assets/images/OD5.png',
                        caption: 'Wrecked Ship Environment'
                    },
                    {
                        src: 'assets/images/model1.png',
                        caption: 'Shark Enemy Model'
                    },
                    {
                        src: 'assets/images/model2.png',
                        caption: 'Coconut Health Item Model'
                    },
                ]
            },
        ]
    },
    {
        id: 'cafe',
        title: '3D Isometric Cafe',
        subtitle: 'Stylized Environment Art',
        date: '2025.12',
        category: '3d-art',
        subcategory: 'environment',
        description: 'A stylized 3D isometric cafe created with a soft, cozy aesthetic.',
        thumbnail: 'assets/images/cafe.png',
        heroImage: '',
        role: '3D Artist',
        projectType: 'Stylized Environment',
        software: ['Blender'],
        skills: ['3D Modeling', 'Texturing', 'Lighting'],
        galleryTitle: 'Production',
        images: [
            'assets/images/cafe_4.png',
            'assets/images/cafe_1.png',
            'assets/images/cafe_2.png',
            'assets/images/cafe_3.png'
        ]
    },
    {
        id: 'scillica',
        title: 'Re:Scillica Environment',
        subtitle: 'Modular Environment Design',
        date: '2026.10.10',
        category: '3d-art',
        subcategory: 'environment',
        description: 'An environment created using a modular design system, featuring three distinct levels.',
        thumbnail: 'assets/images/environment.png',
        heroImage: '',
        role: '3D Environment Artist',
        projectType: 'Team-based Capstone Project',
        software: ['Blender', 'Unity'],
        skills: ['3D Modeling', 'Texturing'],
        galleryTitle: 'Production',
        images: [
            'assets/images/ev1.png',
            'assets/images/ev2.png',
            'assets/images/ev3.png'
        ]
    },
    {
        id: 'inova',
        title: 'INOVA Equipment',
        subtitle: '3D Medical Equipment',
        date: '2026.10.10',
        category: '3d-art',
        subcategory: 'modeling',
        description: 'Participated in a service-learning project with VSGI, creating 3D medical equipment for a training simulation.',
        thumbnail: 'assets/images/inova.png',
        heroImage: '',
        role: 'Intern 3D Artist',
        projectType: 'Medical Training Simulation',
        software: ['Blender'],
        skills: ['3D Modeling', 'Texturing'],
        galleryTitle: 'Production',
        images: [
            'assets/images/inova1.png',
            'assets/images/inova.png'
        ]
    },
    {
        id: 'self-portrait',
        title: 'Self-Portrait',
        subtitle: '3D Character Modeling',
        date: '',
        category: '3d-art',
        subcategory: 'modeling',
        description: 'Created a 3D self-portrait through modeling, retopology, UV mapping, and texturing.',
        thumbnail: 'assets/images/portrait.png',
        heroImage: '',
        role: '3D Artist',
        projectType: '3D Self-Portrait',
        software: ['Blender'],
        skills: ['Modeling', 'Retopology', 'UV Mapping', 'Texturing'],
        galleryTitle: 'Production',
        images: [
            'assets/images/pt1.png',
            'assets/images/pt2.png',
            'assets/images/portrait.png',
            'assets/images/pt3.png'
        ]
    },
    {
        id: 'Mr.Junior Charater Animation',
        title: 'Mr.Junior Character Animation',
        subtitle: '2D Animation Project',
        date: '2026.12',
        category: '2d-art',
        subcategory: 'animation',
        description: 'A concise project description.',
        thumbnail: 'assets/images/mrj1.png',
        heroImage: 'assets/images/mrj2.jpg',
        role: '2d animator',
        projectType: 'personal project',
        software: ['procreate', 'procreate dream'],
        skills: ['2d illustration', '2d animation'],
        galleryTitle: 'Artwork',
        images: [
            {
                src: 'assets/images/mrj1.png',
                caption: 'Character Concept Art'
            },
            {
                src: 'assets/images/mrjanim2.mp4',
                caption: 'Sports Action Animation'
            },
            {
                src: 'assets/images/mrjanim3.mp4',
                caption: 'Walk Cycle Animation'
            },
            {
                src: 'assets/images/mrjanim1.mp4',
                caption: 'Final Animation'
            },
        ]
    },
    {
        id: 'Lotte World Illustration',
        title: 'Lotte World Illustration',
        subtitle: '2D Illustration Project',
        date: '2025.08',
        category: '2d-art',
        subcategory: 'illustration',
        description: 'A series of digital illustrations reimagining Lotte World attractions through vibrant color palettes, grainy textures, and whimsical compositions. The project captures the playful and nostalgic atmosphere of an amusement park through a stylized visual approach.',
        thumbnail: 'assets/images/lt1.png',
        heroImage: 'assets/images/lt1.png',
        role: '2d Illustrator',
        projectType: 'personal project',
        software: ['procreate'],
        skills: ['2d illustration'],
        galleryTitle: 'Production',
         images: [
                    {
                        src: 'assets/images/lt1.png',
                        caption: 'Commet Express'
                    },
                    {
                        src: 'assets/images/lt2.png',
                        caption: 'Sweet Dream'
                    },
                     {
                        src: 'assets/images/lt3.png',
                        caption: 'Flume Ride'
                    },
                                        {
                        src: 'assets/images/lt4.png',
                        caption: "Pharaoh's Fury"
                    },
                ]
    }


];

/*
Example entry to copy into portfolioProjects when adding a project:
{
    id: 'unique-project-id',
    title: 'Project title',
    subtitle: 'Project subtitle',
    date: 'YYYY.MM',
    category: '2d-art',
    subcategory: 'uiux',
    description: 'A concise project description.',
    thumbnail: 'assets/images/project-thumbnail.png',
    heroImage: 'assets/images/project-hero.png',
    role: '',
    projectType: '',
    software: ['Application name'],
    skills: ['Skill name'],
    sections: [
        {
            title: 'Environment',
            description: '',
            images: [
                {
                    src: 'assets/images/environment-detail-1.png',
                    caption: 'Environment overview'
                },
                'assets/images/environment-detail-2.png'
            ]
        },
        {
            title: 'Modeling',
            description: 'Optional section description.',
            images: [
                {
                    src: 'assets/images/modeling-detail-1.png',
                    caption: 'Wireframe & Topology'
                },
                'assets/images/modeling-detail-2.png'
            ]
        }
    ],
    galleryTitle: 'Production',
    images: [
        'assets/images/project-detail-1.png',
        'assets/images/project-detail-2.png'
    ]
}
Use category "3d-art" with subcategory "environment", "modeling", or "etc"
for 3D projects; use category "2d-art" with "illustration", "uiux", "animation",
or "etc"
for 2D projects. Keep IDs unique and make sure each referenced file exists.
Optional project-detail fields are subtitle, heroImage, role, projectType,
software, skills, sections, and galleryTitle. When heroImage is empty or
omitted, the thumbnail is used. Software and skills accept arrays of strings.
Empty metadata values display as an em dash; other empty optional values are not
displayed. The date accepts YYYY.MM or YYYY.MM.DD and is formatted for display
without changing the source value. A non-empty sections array takes precedence
over galleryTitle and images; leave sections empty or omit it to use the legacy
single-gallery fields.
*/
