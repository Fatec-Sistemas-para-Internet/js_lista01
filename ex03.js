function compareTriplets(a, b) {
    let pts = [0, 0]
    for(let i = 0; i <= 2; i++){
        if(a[i] > b[i])
            pts[0]++
        else if(a[i] < b[i])
            pts[1]++
    }
    return pts
}