import ApplicationModel from '../models/ApplicationModel.js';

class ApplicationController {

    static async getDashboardSummary(req, res) {
        try {
            const result = await ApplicationModel.getDashboardSummaryModel(req.user);

            if(result) {
                
                res.json({
                    totalApplications: result.total,
                    statusCounts: result.statuses,
                    nextEvent: result.nextEvent[0]
                });
            } else {
                res.status(500).json({ message: result.error });
            }
        } catch (error) {
            res.status(500).json({ message: error });
        }
    }

}

export default ApplicationController;