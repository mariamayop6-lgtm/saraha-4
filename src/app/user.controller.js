export async function uploadProfilePicture(req, res, next): Promise<void> {
    try {
        // get data from req
        const file = req.file;
        const userId = req.user?.sub;

        // call service
        await userService.uploadProfilePicture(file, userId);

        // send response
        res.json({message: "profile picture uploaded successfully", success: true});
    } catch (error) {
        next(error);
    }
}