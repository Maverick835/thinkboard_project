import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, resp, next) =>{
    
    try {
        const {success} = await ratelimit.limit("my-rate-limit");

        if(!success) {
            return resp.status(429).json({
                message: "Too many request, Please try again later"
            });
        }

        next();
    } catch (error) {
        console.log("Rate limit error", error);
        next(error);
    }

}

export default rateLimiter;