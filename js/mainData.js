const mainData = () => {
    fetch('https://layout-25742-default-rtdb.firebaseio.com/anime.json')
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            console.log(data);

        })
}

mainData()