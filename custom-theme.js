const cssFiles = [
    'https://mrdio-creator.github.io/processmaker-theme2/custom-theme.css',
];

cssFiles.forEach(url => {
    const link = document.createElement('link');

    link.href = url;
    link.type = 'text/css';
    link.rel = 'stylesheet';
    link.media = 'screen,print';

    document.head.appendChild(link);
});
