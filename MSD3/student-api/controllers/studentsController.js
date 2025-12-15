let students=[]; //temp data

exports.createStudent =(req,res)=>{
    const student =req.body;
    students.push(student)
    res.status(201).json(student);
}
exports.getStudents=(req,res)=>{
    res.json(students);
}
exports.updateStudent=(req,res)=>{
    const index=req.params.index;
    students[index]=req.body;
    res.json(students[index]);
}
exports.deleteStudent=(req,res)=>{
    const index=req.params.index;
    students.splice(index,1);
    res.json({message:"Deleted"})
}
