import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { AppRoutes } from './routes.js';

export default class App
{
    constructor()
    {
        this.port = String(process.env.PORT);
        this.app = express();
        this.srv = new AppRoutes();

        this.middlewares();
        this.routes();
    }

    /**
     * @param {number | string} prt 
     */
    set port(prt)
    {
        typeof prt === "number" ? this.__port = prt : this.__port = Number(prt);
    }

    /**
     * @returns { number }
     */
    get port()
    {
        return this.__port
    }

    /**
     * @private
     */
    middlewares()
    {
        this.app.use(express.json());
        this.app.use(cors());
    }

    /**
     * @private
     */
    routes()
    {
        this.app.use( this.srv.getRoutes() );
    }

    /**
     * @private
     * @returns {Server<typeof IncomingMessage, typeof ServerResponse>}
     */
    listen()
    {
        return this.app.listen(this.port, () => {
            console.log(`
                Server online!
                Go to: http://localhost:${this.port}    
            `);
        });
    }

    /**
     * @public
     * @returns { Server<any, any> }
     */
    run()
    {
        return this.listen();
    }
}
