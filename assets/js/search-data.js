// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-our-large-spatial-model-lsm-is-accepted-to-neurips-2024-as-co-first-author",
          title: 'Our Large Spatial Model (LSM) is accepted to NeurIPS 2024 as co-first author....',
          description: "",
          section: "News",},{id: "news-dynamicverse-is-accepted-to-neurips-2025",
          title: 'DynamicVerse is accepted to NeurIPS 2025.',
          description: "",
          section: "News",},{id: "news-three-papers-accepted-to-cvpr-2026-spatialstack-co-first-vlm-3r-co-first-and-thinking-in-dynamics",
          title: 'Three papers accepted to CVPR 2026: SpatialStack (co-first), VLM-3R (co-first), and Thinking in...',
          description: "",
          section: "News",},{id: "news-received-my-m-s-from-xiamen-university",
          title: 'Received my M.S. from Xiamen University.',
          description: "",
          section: "News",},{id: "news-started-my-ph-d-at-texas-a-amp-amp-m-university-in-the-phai-lab-advised-by-prof-zhiwen-fan",
          title: 'Started my Ph.D. at Texas A&amp;amp;amp;M University in the PHAI Lab, advised by...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Resume_Jian_Zhang.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%7A%6A%72%61%6E%64%6F%6D%79%65%61%68@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jzh15", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qBNtBsAAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
