function dotProduct(vectorA, vectorB) {
    let sum = 0;
    for(let i = 0; i < vectorA.length; i++) {
        sum += vectorA[i] * vectorB[i];
    }
    return sum;
}

function vectorMagnitude(vector) {
    let sum = 0;
    for(let i = 0; i < vector.length; i++) {
        sum += vector[i] * vector[i];
    }
    return Math.sqrt(sum);
}

function cosineSimilarity(vectorA, vectorB) {
    if (vectorA.length !== vectorB.length) {
        throw new Error("Vectors must be of the same length");
    }

    if(vectorMagnitude(vectorA) === 0 || vectorMagnitude(vectorB) === 0) {
        return 0;
    }

    const dot = dotProduct(vectorA, vectorB);
    const magnitudeA = vectorMagnitude(vectorA);
    const magnitudeB = vectorMagnitude(vectorB);
    return dot / (magnitudeA * magnitudeB);
}

export const vectorMaths = {
    dotProduct,
    vectorMagnitude,
    cosineSimilarity
};