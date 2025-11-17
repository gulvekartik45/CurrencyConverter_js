document.getElementById('job-form').addEventListener('submit', function(event){
    event.preventDefault();
    
    let query = document.getElementById('query').value;
    let country = document.getElementById('country').value;
    fetchJob(query, country);
});

const fetchJob = async (query, country) => {

    document.getElementById("loader").style.display = "block";
    document.getElementById("jobresults").innerHTML = "";

    let queryParam = query.trim() === '' ? 'developer jobs in pune' : query;
    queryParam = queryParam.replace(/\s+/g, '%20');

    let countryParam = country.trim() === '' ? 'in' : country;
    countryParam = countryParam.replace(/\s+/g, '%20');

    const url = `https://jsearch.p.rapidapi.com/search?query=${queryParam}&page=1&num_pages=1&country=${countryParam}&date_posted=all`;

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '2997e0365bmsh74a9231316dd87ep19b3aajsn7de13b8b6c21',
            'x-rapidapi-host': 'jsearch.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);

        document.getElementById("loader").style.display = "none";

        const result = await response.json();
        const resultArray = result.data;

        let output = `<h2>Job Results</h2>`;

        resultArray.map((job) => {
            output += `
            <div class="job-card">
                <h3>${job.job_title}</h3>
                <p><strong>Company:</strong> ${job.employer_name}</p>
                <p><strong>Location:</strong> ${job.job_city}, ${job.job_country}</p>
                <p><strong>Posted:</strong> ${job.job_posted_at_datetime_utc}</p>

                <span class="toggle-btn">Show Description ▼</span>

                <div class="job-desc">
                    <p>${job.job_description}</p>
                </div>

                <a href="${job.job_apply_link}" target="_blank">Apply Here</a>
            </div>`;
        });

        document.getElementById('jobresults').innerHTML = output;

        document.querySelectorAll(".toggle-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const card = btn.parentElement;
                card.classList.toggle("open");

                btn.textContent = card.classList.contains("open") 
                    ? "Hide Description ▲" 
                    : "Show Description ▼";
            });
        });

    } catch (error) {
        document.getElementById("loader").style.display = "none";
        document.getElementById('jobresults').innerHTML = "Error fetching jobs.";
    }
};
