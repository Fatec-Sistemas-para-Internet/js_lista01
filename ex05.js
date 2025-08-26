function diagonalDifference(arr) {
    let sum1 = 0
    let sum2 = 0
    for(let i = 0; i < arr.length; i++){
        sum1 += arr[i][i]
    }
    for(let i = 0, j = arr.length-1; i < arr.length; i++, j--){
        sum2 += arr[i][j]
    }
    return Math.abs(sum1 - sum2)
}