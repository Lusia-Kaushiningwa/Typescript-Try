function encryptImage(image) {
    const n = image.length; // 1000

    // Step 1: Apply V (column shifts)
    const afterV = Array.from({ length: n }, () => Array(n));

    for (let col = 0; col < n; col++) {
        for (let row = 0; row < n; row++) {
            const newRow = (row + col) % n; // shift down by column index
            afterV[newRow][col] = image[row][col];
        }
    }

    // Step 2: Apply H (row shifts)
    const afterH = Array.from({ length: n }, () => Array(n));

    for (let row = 0; row < n; row++) {
        for (let col = 0; col < n; col++) {
            const newCol = (col + row) % n; // shift right by row index
            afterH[row][newCol] = afterV[row][col];
        }
    }

    return afterH;
}