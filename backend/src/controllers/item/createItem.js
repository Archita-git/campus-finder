const Item = require('../../models/Item');
const sendMatchEmail = require("../../utils/email");

module.exports = async (req,res,next) => {
    try{
       const {name,category,location,date,contact,email,status} = req.body;
       const imageUrl = req.file ? req.file.path : "default.jpg";
       const finalStatus =
      status && ["Lost", "Found"].includes(status) ? status : "Lost";


       const i = await Item.create({
        name,
        category,
        location,
        date,
        contact,
        email,
        image : imageUrl,
        status : finalStatus,
        uploadedBy: req.user._id,
        createdAt:Date.now()
       });let match = null;

if (i.status === "Found") {
  match = await Item.findOne({
    status: "Lost",
    name: { $regex: new RegExp(i.name, "i") }
  });
}

if (i.status === "Lost") {
  match = await Item.findOne({
    status: "Found",
    name: { $regex: new RegExp(i.name, "i") }
  });
}
if (match) {
  console.log("MATCH FOUND!");

  await sendMatchEmail(
    match.email,     // person who lost item
    i.contact,       // finder contact
    i.name
  );

  console.log("EMAIL SENT!");
}

    res.status(201).json({message:'item uploaded successfully!!',item:i});
    }
    catch(err){
        next(err);
    }
}