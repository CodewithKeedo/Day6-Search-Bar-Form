        
        document.addEventListener('DOMContentLoaded',()=>{;
        const searchInput = document.getElementById('searchInput');
        const searchStatus = document.getElementById('searchStatus');
        const searchBtn = document.getElementById('searchBtn');
        const resultsDiv = document.getElementById('results');

        //Check if all required elements exist
        if(!searchInput || !searchBtn || !searchStatus || !resultsDiv){
            console.error('One or more DOM elements are missing. Check your HTML IDs and classes.');
            return;
        }

        // Dummy data
        const data = [
            "Javascript",
            "Kotlin",
            "Java",
            "Python",
            "Assembly language",
            "Cascading styles",
            "Watermelon",
            "Mango",
            "Blueberry",
            "Peach"
        ];

        searchInput.addEventListener('input', () => {
            if (searchInput.value.trim() !== '') {
                searchStatus.textContent = 'Searching...';
            } else {
                searchStatus.textContent = '';
                resultsDiv.innerHTML = '';
            }
        });

        searchBtn.addEventListener('click', ()=> {
            const query = searchInput.value.trim().toLowerCase();
            resultsDiv.innerHTML = '';
            if (query === '') {
                searchStatus.textContent = 'Please enter a search term.';
                return;
            }
            searchStatus.textContent = 'Searching...';

            // Simulate search
            const filtered = data.filter(item => item.toLowerCase().includes(query));
            if (filtered.length > 0) {
                searchStatus.textContent = `Found ${filtered.length} result(s):`;
                resultsDiv.innerHTML = filtered.map(item => `<div class="result-item">${item}</div>`).join('');
            } else {
                searchStatus.textContent = 'No results found.';
            }
        });
        })
        searchInput.addEventListener('keydown', e =>{
            if(e.key === 'Enter'){
                searchBtn.click();
            }
        })
