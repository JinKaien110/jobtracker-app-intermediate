const express = require('express');
const router = express.Router();

const jobs = [
    { id: 1, title: 'Web Developer', company: 'Google' },
    { id: 2, title: 'Backend Engineer', company: 'Amazon' },
];

router.get('/', (req, res) => {
    res.json(jobs);
});

module.exports = router;