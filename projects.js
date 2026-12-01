// Register each portfolio project once here. Image paths are relative to the site root.
// category: "3d-art" or "2d-art"; subcategory:
// 3D Art: "environment", "modeling", or "etc"
// 2D Art: "illustration", "uiux", "animation", or "etc"
window.portfolioProjects = [
    {
        id: 'The Odyssey : Return to Ithaca',
        title: 'The Odysse : Return to Ithaca',
        subtitle: 'Capstone Project',
        date: '2026.12',
        category: ['2d-art', '3d-art'],
        subcategory: ['environment', 'modeling', 'illustration'],
        description: `The Odyssey: Return to Ithaca is a third-person 3D platformer inspired by Greek mythology, following Odysseus on his journey home. Developed as a team-based capstone project, the game features stylized low-poly environments, platforming challenges, and narrative-driven exploration. My contributions include environment design, 3D modeling, texturing, character rigging, 2D illustration, UI/UX design, and real-time implementation in Unity. 
        Throughout the project, I focused on creating a cohesive visual identity while ensuring that artistic elements support gameplay mechanics and player progression.`,
        thumbnail: 'assets/images/ODT.png',
        heroImage: 'assets/images/ODT.png',
        role: '3D Artist, 2D Artist',
        projectType: 'Team-based Capstone Project',
        software: ['Blender, Unity, Procreate, Figma'],
        skills: ['3D Modeling', 'Environment Design', 'Texturing', 'Lighting', 'Animation', 'Game Implementation', '2D Illustration', 'UI/UX Design'],
        sections: [
            {
                title: 'Environment & Level Design',
                description: 'Designed the environments for Wrecked Ship and Lotus Island based on each level’s traversal principles.',
                images: [
                    'assets/images/OD1.png',
                    'assets/images/OD3.png',
                    'assets/images/OD4.png',
                    'assets/images/OD6.png'
                ]
            },
            {
                title: 'Character Modeling & Animation',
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
                title: 'World Map Illustration & Animation',
                description: 'Illustrated the world map and brought it to life through animated visual effects.',
                images: [
                    'assets/images/mapanim.mp4',
                ]
            },
            {
                title: 'Props & Game Assets',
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
        description: 'A stylized 3D isometric café environment designed to evoke a warm and cozy atmosphere through soft lighting, natural materials, and detailed interior furnishings. This project explores various 3D production techniques, including modeling, procedural texturing, physics simulation, particle systems, and rendering in Blender.',
        thumbnail: 'assets/images/cafe.png',
        heroImage: '',
        role: '3D Environment Artist',
        projectType: 'Stylized Environment',
        software: ['Blender'],
        skills: [
            '3D Modeling',
            'Procedural Texturing',
            'Shader Nodes',
            'Rigid Body Simulation',
            'Particle Systems',
            'Lighting',
            'Rendering'
        ],
        galleryTitle: 'Production',
        sections: [
            {
                title: '01. Final Renders',
                description: 'Designed and modeled a stylized isometric café featuring warm lighting, natural materials, custom furniture, and detailed decorative props.',
                images: [
                    {
                        src: 'assets/images/cafe_4.png',
                        caption: 'Final Environment Render'
                    },
                    {
                        src: 'assets/images/cafe_3.png',
                        caption: 'Interior Details'
                    },
                    {
                        src: 'assets/images/cafe_2.png',
                        caption: 'Alternative Camera Angle'
                    },
                    {
                        src: 'assets/images/cafe_1.png',
                        caption: 'Lighting & Composition'
                    },
                ]
            },
            {
                title: 'Texturing & Material Design',
                description: 'Created procedural materials using Blender’s shader nodes, incorporating surface patterns, roughness, and bump mapping to achieve detailed and visually cohesive textures.',
                images: [
                    {
                        src: 'assets/images/text1.png',
                        caption: 'Procedural Leather Material'
                    },
                    {
                        src: 'assets/images/text2.png',
                        caption: 'Procedural Marble Material'
                    },
                    {
                        src: 'assets/images/text3.png',
                        caption: 'Procedural Rough Wall Material'
                    },
                ]
            },
            {
                title: 'Rigid Body Physics Simulation',
                description: 'Applied rigid body physics to individual coffee beans to achieve natural falling motion, collisions, and realistic distribution within the sack. The simulation results were baked into animation keyframes.',
                images: [
                    {
                        src: 'assets/images/phy1.png',
                        caption: 'Rigid Body Simulation & Baked Keyframes'
                    },
                    {
                        src: 'assets/images/phy2.mp4',
                        caption: '	Coffee Bean Drop Simulation'
                    },
                ]
            },
            {
                title: 'Particle Systems',
                description: 'Utilized Blender’s particle systems to distribute foliage and generate fine fabric fibers, adding organic details without manually modeling each individual element.',
                images: [
                    {
                        src: 'assets/images/par1.png',
                        caption: 'Particle-Based Foilage Distribution'
                    },
                    {
                        src: 'assets/images/par2.png',
                        caption: 'Fabric Fibers Using Hair Particles'
                    },
                ]
            },
            {
                title: 'Scene Assembly & Rendering',
                description: 'Modeled individual assets in separate Blender files and assembled them into the final environment using the Append workflow. Rendered the scene using Cycles, focusing on realistic material interactions, soft shadows, and warm lighting.',
                images: [
                    {
                        src: 'assets/images/render.png',
                        caption: 'Final Scene Assembly & Render Setup'
                    },

                ]
            },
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
        description: 'A 2D character animation project exploring expressive character movement, personality, and visual storytelling through character concept art, walk cycles, action sequences, and short-form animation.',
        thumbnail: 'assets/images/mrj1.png',
        heroImage: 'assets/images/mrj2.jpg',
        role: '2D Animator',
        projectType: 'personal project',
        software: ['Procreate', 'Procreate Dreams'],
        skills: ['2D illustration', '2D animation'],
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
        role: '2D Illustrator',
        projectType: 'personal project',
        software: ['Procreate'],
        skills: ['2D illustration'],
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
