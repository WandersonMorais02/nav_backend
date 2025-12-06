import { Router } from "express";
import { HomeController } from "./controllers/home/home.js";

export class AppRoutes
{
    constructor() {
        this.server = Router();
        this.homeController = new HomeController();
        this.setRoutes();
    }

    home() {
        this.server.get('/', this.homeController.index);
    }

    /**
     * @private
     */
    setRoutes()
    {
        this.home();
    }

    /**
     * @public
     * @returns { Router }
     */
    getRoutes()
    {
        return this.server;
    }
}