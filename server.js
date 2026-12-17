require('dotenv').config();
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const users = new Map();





import express from 'express';




const app = express();
app.use(express.json());

// POST /api/users - new user
app.post('/api/users', (req, res) => {
    try {
        res.status(201).json(createUser(req.body.id, req.body.name));
    } catch (error) {
        res.status(error.message === 'User already exists' ? 409 : 400.).json({ error: error.message });
    }
});

// POST /api/users/:userId/tracks - Users have tracks 
app.post('/api/users/:userId/tracks', (req, res) => {

    try {
        res.status(201).json(addTrack(req.params.userID, req.body));
    } catch (error) {
        const status = error.message === 'User not found' ? 404:
        error.message === 'Track already exists' ? 409 : 400;
        res.status(status).json({ error: error.message });
    }

});


// DELETE /api/user
app.delete('/api/users/:userId/tracks/:trackId', (req, res) => {
    try {
        res.json(removeTrack(req.params.userId, req.params.trackId));
    } catch (error) {
        const status = error.message === "User not found" || error.message === 'Track not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
});

app.get('/api/users/: userId', (req, res) => {
    try {
        res.json(getUser(req.params.userID));
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
});

app.get('/api/tracks/search', (req, res) => {
    res.json(searchTracks(req.query.query || req.query.q));
});


app.use((error, req, res, next) =>{
    res.status(error.status || 500).json({ error: error.message || 'Internal server error' });
});
