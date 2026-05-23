function aggregateMetrics(results,durationMs){
    const total=results.length;
    const succesfull=results.filter(r=>r.status==="fulfilled" && r.value.success);
    const failed=total-succesfull.length;

    const responseTimes=succesfull.map(r=>r.value.responseTime);
    const avgResponseTime=responseTimes.length?Math.round(responseTimes.reduce((a,b)=>a+b,0)/responseTimes.length):0;

    const rps=Math.round((total/durationMs)*1000);

    return {
        total,
        successful:succesfull.length,
        failed,
        failureRate:parseFloat(((failed/total)*100).toFixed(2)),
        avgResponseTime,
        rps
    }
    
}
module.exports={aggregateMetrics};
