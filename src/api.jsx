export async function fetchCat () {
    try {
        const response = await fetch('https://api.thecatapi.com/v1/images/search')

        if(!response.ok) {
            throw new Error
        }
        const data = await response.json();
        return data;

    } catch(error) {
        console.log(error);
    }
    
}
