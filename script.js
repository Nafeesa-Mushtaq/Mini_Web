const search = document.querySelector('#search');
const category = document.querySelector('#category');
const projects = document.querySelectorAll('.project');
function filterProjects() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    projects.forEach((project) => {
        const matchesText = project.dataset.search.toLowerCase().includes(query);
        const matchesCategory =
            category.value === 'all' || project.dataset.category === category.value;
        project.hidden = !matchesText || !matchesCategory;
        if (!project.hidden) count++;
    });
    document.querySelector('#count').textContent = count + (count === 1 ? ' project' : ' projects');
    document.querySelector('#empty').hidden = count !== 0;
}
search.addEventListener('input', filterProjects);
category.addEventListener('change', filterProjects);
