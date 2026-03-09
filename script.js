const movieData = [
    { poster: 'Boredom Buster/grown_ups_ver2.jpg', link: 'https://www.cineby.gd/movie/38365' },
    { poster: 'Boredom Buster/i_robot_ver2.jpg', link: 'https://www.cineby.gd/movie/2048' },
    { poster: 'Boredom Buster/lucy.jpg', link: 'https://www.cineby.gd/movie/240832' },
    { poster: 'Boredom Buster/mark_felt_the_man_who_brought_down_the_white_house.jpg', link: 'https://www.cineby.gd/movie/390061' },
    { poster: 'Boredom Buster/maze_runner_ver12.jpg', link: 'https://www.cineby.gd/movie/198663' },
    { poster: 'Boredom Buster/salt.jpg', link: 'https://www.cineby.gd/movie/27576' },
    { poster: 'Boredom Buster/tomorrow_when_the_war_began_ver2.jpg', link: 'https://www.cineby.gd/movie/43930' },
    { poster: 'Boredom Buster/mr_and_mrs_smith_ver3.jpg', link: 'https://www.cineby.gd/movie/787' },
    { poster: 'Boredom Buster/twenty_one_jump_street.jpg', link: 'https://www.cineby.gd/movie/64688' },
    { poster: 'Boredom Buster/white_house_down_ver7.jpg', link: 'https://www.cineby.gd/movie/117251' }
];

const tvShowData = [
    { poster: 'US TV Shows/fallout.jpg', link: 'https://www.cineby.gd/tv/106379' },
    { poster: 'US TV Shows/game_of_thrones.jpg', link: 'http://cineby.gd/tv/1399' },
    { poster: 'US TV Shows/knight_of_the_seven_kingdoms.jpg', link: 'http://cineby.gd/tv/224372' },
    { poster: 'US TV Shows/landman_ver6.jpg', link: 'https://www.cineby.gd/tv/157741' },
    { poster: 'US TV Shows/night_manager_ver3.jpg', link: 'https://www.cineby.gd/tv/61859' },
    { poster: 'US TV Shows/pitt.jpg', link: 'https://www.cineby.gd/tv/250307' },
    { poster: 'US TV Shows/pluribus.jpg', link: 'https://www.cineby.gd/tv/225171' },
    { poster: 'US TV Shows/ponies_ver2.jpg', link: 'https://www.cineby.gd/tv/262793' },
    { poster: 'US TV Shows/star_trek_starfleet_academy_ver2.jpg', link: 'https://www.cineby.gd/tv/1855' },
    { poster: 'US TV Shows/stranger_things.jpg', link: 'https://www.cineby.gd/tv/66732' }
];

const indiaShowData = [
    { poster: 'top 10 india today/absolution.jpg', link: 'https://www.cineby.gd/movie/974453' },
    { poster: 'top 10 india today/carryon.jpg', link: 'https://www.cineby.gd/movie/1005331' },
    { poster: 'top 10 india today/cars_two_ver8.jpg', link: 'https://www.cineby.gd/movie/49013' },
    { poster: 'top 10 india today/cars_ver4.jpg', link: 'https://www.cineby.gd/movie/920' },
    { poster: 'top 10 india today/deadpool_and_wolverine_ver12.jpg', link: 'https://www.cineby.gd/movie/533535' },
    { poster: 'top 10 india today/doraibu_mai_ka.jpg', link: 'https://www.cineby.gd/movie/758866' },
    { poster: 'top 10 india today/top_gun_maverick_ver5.jpg', link: 'https://www.cineby.gd/movie/361743' },
    { poster: 'top 10 india today/wake_up_dead_man_a_knives_out_mystery.jpg', link: 'https://www.cineby.gd/movie/812583' },
    { poster: 'top 10 india today/WhatsApp Image 2026-01-29 at 8.01.55 AM.jpeg', link: 'https://www.cineby.gd/tv/1396' },
    { poster: 'top 10 india today/WhatsApp Image 2026-01-29 at 8.04.01 AM.jpeg', link: 'https://www.cineby.gd/movie/1368166' }
];

function createPosters(container, data) {
    data.forEach((item, index) => {
        const posterContainer = document.createElement('div');
        posterContainer.className = 'poster-container';
        
        const posterDiv = document.createElement('div');
        posterDiv.className = 'poster';
        posterDiv.style.backgroundImage = `url('${item.poster}')`;
        
        const numberSpan = document.createElement('span');
        numberSpan.className = 'poster-number';
        numberSpan.textContent = index + 1;
        
        posterDiv.appendChild(numberSpan);
        
        const streamLink = document.createElement('a');
        streamLink.className = 'stream-link';
        streamLink.href = item.link;
        streamLink.target = '_blank';
        streamLink.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5v14l11-7z" fill="currentColor"/>
            </svg>
            Watch Now
        `;
        
        posterContainer.appendChild(posterDiv);
        posterContainer.appendChild(streamLink);
        container.appendChild(posterContainer);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    createPosters(document.getElementById('posters1'), movieData);
    createPosters(document.getElementById('posters2'), tvShowData);
    createPosters(document.getElementById('posters3'), indiaShowData);

    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});
