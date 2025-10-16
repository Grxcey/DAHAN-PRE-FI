const express = require("express");
const router = express.Router();

//import model
const {match} = require("../models");

//routes
//add new match
router.post("/new", async (req, res) => {
    try{
        // add new match
        const match = req.body;
        await match.create(match);
        res.status(200).send({
            message: "Successfully created",
        });
    } catch (error) {
        res.status(200).send)({
            message: "An error"
        })
    }

    )
  
      