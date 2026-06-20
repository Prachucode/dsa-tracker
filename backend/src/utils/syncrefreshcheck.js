import { syncQueue } from "../queues/syncqueue.js"
// this api will be called on every refresh and will be starting point of our background job
export const syncrefresh = async(req, res) => {
    try{
        const userId = req.user.id
            syncQueue.add('cfsync', {userId}, {
                jobId: `syn-${userId}`, // idempotent key will help limit api calls 
                removeOnComplete: true
            })
        return res.status(200).json({
      success: true,
      message: "Refresh started"
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}