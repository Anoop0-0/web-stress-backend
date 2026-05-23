const axios = require("axios");

const { aggregateMetrics } = require("./metrics");

async function runBatch(url, batchSize) {
    const requests = Array.from({ length: batchSize }, async() => {
        const start = Date.now();
        try {
            await axios.get(url, { timeout: 10000 });
            return { success: true, responseTime: Date.now() - start };
        } catch  {
            return { success: false, responseTime: Date.now() - start };
        }
    });
    
    const batchStart=Date.now();
    const results=await Promise.allSettled(requests);
    const durationMs=Date.now()-batchStart;

    return aggregateMetrics(results,durationMs);
}

async function startLoadTest(url,totalUsers,batchSize=100,onBatchComplete){
    const batches=Math.ceil(totalUsers/batchSize);

    for(let i=0;i<batches;i++){
        const currentBatch=Math.min(batchSize,totalUsers-i*batchSize);
        const Metrics=await runBatch(url,currentBatch);
        onBatchComplete({...Metrics,batchNumber:i+1,totalBatches:batches});
    }

}
module.exports={startLoadTest};

