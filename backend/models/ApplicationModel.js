import { ObjectId } from 'mongodb';
import { connectDB } from '../config/db.js';

class ApplicationModel {

    static async findUserByEmail(email) {
        const db = await connectDB();
        const result = await db.collection('applications').findOne({ email });
        return result;
    }

    static async getDashboardSummaryModel(user) {
        const db = await connectDB();
        try {
            
            const userRecord = await this.findUserByEmail(user.email);

            if(!userRecord) return { error: 'User not found' };

            const email = userRecord.email;

            const total = await db.collection('applications').countDocuments({ email });

            const statuses = await db.collection('applications').aggregate([
                { $match: { email } },
                { $group: {
                     _id: "$status", 
                     count: { $sum: 1 } 
                    } 
                },
            ]).toArray();

            const nextEvent = await db.collection('applications').aggregate([
                { $match: { email } },
                { $addFields: {
                    nextDate: {
                        $cond: [
                            { $and: [ 
                                { $ne: [ "$interviewDate", null ] },
                                { $ne: [ "$deadline", null ] }
                            ]
                        },
                            { $min: [ "$interviewDate", "$deadline" ]},
                            { $ifNull: [ "$interviewDate", "$deadline" ]}
                        ]
                    }
                }
            },
            { $match: {
                 nextDate: { $gte: new Date() } 
                } 
            },
            { $sort: { nextDate: 1} },
            { $limit: 1 }
            ]).toArray();

            console.log(nextEvent[0])

            return { total, statuses, nextEvent: nextEvent[0] || null };

        } catch (error) {
            return { error: error.message };
        }
    }
}

export default ApplicationModel;