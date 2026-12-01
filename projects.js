// Register each portfolio project once here. Image paths are relative to the site root.
// category: "3d-art" or "2d-art"; subcategory:
// 3D Art: "environment", "modeling", or "etc"
// 2D Art: "illustration", "uiux", "animation", or "etc"
window.portfolioProjects = [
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
        software: ['procreate','procreate dream'],
        skills: ['2d illustration', '2d animation'],
        galleryTitle: 'Production',
        images: [
            'assets/images/mrj1.png',
            'assets/images/mrjanim1.mp4',
            'assets/images/mrjanim2.mp4',
            'assets/images/mrjanim3.mp4'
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
            'assets/images/lt1.png',
            'assets/images/lt2.png',
            'assets/images/lt3.png',
            'assets/images/lt4.png'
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
software, skills, and galleryTitle. When heroImage is empty or omitted, the
thumbnail is used. Software and skills accept arrays of strings. Empty metadata
values display as an em dash; other empty optional values are not displayed.
The date accepts YYYY.MM or YYYY.MM.DD and is formatted for display without
changing the source value.
*/
