
function validateTicket(req, res, next) {
    
    if (
        !req.body ||
        typeof req.body !== 'object' ||
        Array.isArray(req.body)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Request body must be a JSON object'
        });
    }

   
    const { title, description } = req.body;
    let { priority } = req.body;

    if (
        typeof title !== 'string' ||
        typeof description !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'Title and description must be strings'
        });
    }


    if (!title.trim() || !description.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Title and description are required'
        });
    }



    req.body.title = title.trim();
    req.body.description = description.trim();

    
    if (priority === undefined) {
        priority = 'medium';
    }

    
    const allowedPriorities = ['low', 'medium', 'high'];

    if (
        typeof priority !== 'string' ||
        !allowedPriorities.includes(priority)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Invalid priority'
        });
    }

    req.body.priority = priority;


    next();
}

module.exports = validateTicket;
