// GET /authentication check 

router.get("/check", (req, res) => {
    const authenticated = 
    
    (typeof req.isAuthenticated === "function" && req.isAuthenticated()) ||
    Boolean(req.user);

if (!authenticated) {

    return res.status(401).json({
      authenticated: false,
      message: "Authentication required"
    });
  }

  return res.json({
    authenticated: true,
    user: req.user || null
  });
});

module.exports = router;
