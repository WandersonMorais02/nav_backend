
export class HomeController
{
    /**
     * @param { Request } req 
     * @param { Response } res 
     * @returns 
     */
    async index(req, res)
    {
        return res.json({
            server: "Online",
            message: "all already!"
        })
    }
}