import react from 'react'

function catDisplay({ catList }){
    console.log("catList", catList)
    if (catList.length === 0) return <p>No cats yet!</p>
    
    const mappedList = catList.map((cat, index) => {
        return <div className="cat-card" key={cat[0].id}>
                    <img src={cat[0].url}></img>
                </div>
    })
    console.log(mappedList)
    return(
        <div className="cat-grid">
            {mappedList}
        </div>
    )
}
export default catDisplay