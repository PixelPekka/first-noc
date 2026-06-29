const fs = require("fs");
const { parse } = require("csv-parse/sync");
const tf = require("@tensorflow/tfjs-node");

// ------------------------------
// Load CSV
// ------------------------------

function loadData() {
    const file = fs.readFileSync("./NOC_ML_Alert_Dataset_1000.csv", "utf8");

    return parse(file, {
        columns: true,
        skip_empty_lines: true
    });
}

// ------------------------------
// Generic Encoder
// ------------------------------

class LabelEncoder {
    constructor() {
        this.map = {};
        this.reverse = {};
        this.index = 0;
    }

    encode(value) {
        if (!(value in this.map)) {
            this.map[value] = this.index;
            this.reverse[this.index] = value;
            this.index++;
        }
        return this.map[value];
    }
}

// ------------------------------
// Create Encoders
// ------------------------------

const deviceEncoder = new LabelEncoder();
const alertEncoder = new LabelEncoder();
const severityEncoder = new LabelEncoder();
const statusEncoder = new LabelEncoder();
const labelEncoder = new LabelEncoder();

// ------------------------------
// Preprocess Dataset
// ------------------------------

function preprocess(data) {

    const features = [];
    const labels = [];

    data.forEach(row => {

        features.push([

            Number(row["CPU(%)"]),
            Number(row["Memory(%)"]),
            Number(row["Disk(%)"]),
            Number(row["Latency(ms)"]),
            Number(row["PacketLoss(%)"]),

            deviceEncoder.encode(row["Device Type"]),
            alertEncoder.encode(row["Alert Type"]),
            severityEncoder.encode(row["Severity"]),
            statusEncoder.encode(row["Status"])

        ]);

        labels.push(labelEncoder.encode(row["Label"]));

    });

    return { features, labels };
}

// ------------------------------
// Shuffle Dataset
// ------------------------------

function shuffle(features, labels) {

    const combined = features.map((x, i) => ({
        x,
        y: labels[i]
    }));

    for (let i = combined.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [combined[i], combined[j]] = [combined[j], combined[i]];
    }

    return {
        features: combined.map(x => x.x),
        labels: combined.map(x => x.y)
    };
}

// ------------------------------
// Train/Test Split
// ------------------------------

function split(features, labels, ratio = 0.8) {

    const trainSize = Math.floor(features.length * ratio);

    return {

        trainX: features.slice(0, trainSize),
        trainY: labels.slice(0, trainSize),

        testX: features.slice(trainSize),
        testY: labels.slice(trainSize)

    };
}

// ------------------------------
// Main
// ------------------------------

async function main() {

    const data = loadData();

    console.log("Rows:", data.length);

    const processed = preprocess(data);

    const shuffled = shuffle(
        processed.features,
        processed.labels
    );

    const sets = split(
        shuffled.features,
        shuffled.labels
    );

    const trainX = tf.tensor2d(sets.trainX);
    const trainY = tf.tensor2d(
        sets.trainY.map(x => [x])
    );

    const testX = tf.tensor2d(sets.testX);
    const testY = tf.tensor2d(
        sets.testY.map(x => [x])
    );

    console.log("Training:", sets.trainX.length);
    console.log("Testing :", sets.testX.length);

    // ------------------------------
    // Build Model
    // ------------------------------

    const model = tf.sequential();

    model.add(tf.layers.dense({
        inputShape: [9],
        units: 32,
        activation: "relu"
    }));

    model.add(tf.layers.dense({
        units: 16,
        activation: "relu"
    }));

    model.add(tf.layers.dense({
        units: 1,
        activation: "sigmoid"
    }));

    model.compile({

        optimizer: "adam",

        loss: "binaryCrossentropy",

        metrics: ["accuracy"]

    });

    console.log("\nTraining Model...\n");

    await model.fit(trainX, trainY, {

        epochs: 50,

        batchSize: 32,

        validationSplit: 0.2,

        verbose: 1

    });

    console.log("\nEvaluating...\n");

    const result = model.evaluate(testX, testY);

    const loss = await result[0].data();
    const accuracy = await result[1].data();

    console.log("\n======================");
    console.log("Test Loss     :", loss[0]);
    console.log("Test Accuracy :", (accuracy[0] * 100).toFixed(2) + "%");
    console.log("======================");

    await model.save("file://./model");

    console.log("\nModel Saved!");

    console.log("\nLabel Encoding");

    console.log(labelEncoder.map);

    console.log("\nAlert Encoding");

    console.log(alertEncoder.map);

}

main();