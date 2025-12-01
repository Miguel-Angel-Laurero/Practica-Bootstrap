  document.addEventListener('DOMContentLoaded', function(){
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('show');
          // Si quieres que solo aparezca una vez, descomenta la siguiente línea:
          // observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.15});

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  });