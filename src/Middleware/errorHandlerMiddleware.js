const errorHandler = (err, req, res, next)=>{

    const statuscode = err.statuscode || 500
    const error = err.message || "bad request"

    res.status(statuscode).json({
        status: "false",
        message: error
    })
}

export default errorHandler 