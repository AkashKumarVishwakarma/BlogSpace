import {Blog} from "../models/Blog.models.js";
import mongoose from "mongoose";

const createBlog = async(req, res)=>{
    try{
        const{title,content,category} = req.body;

        if(!title || !content){
            return res.status(400).json({
                success:false,
                message:"Title and content are required",
            });
        }
        const newBlog = await Blog.create({
            title,
            content,
            category,
            author:req.user._id,
        });

        return res.status(201).json({
            sucess:true,
            message:"Blog created successfully",
            blog:newBlog,
        });
    } catch(error){
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
};


const getAllBlogs = async(req, res)=>{
    try{
        const blogs = await Blog.find()
        .populate("author", "username email")
        .sort({ createdAt:-1 });

        return res.status(200).json({
            success: true,
            totalBlogs: blogs.length,
            blogs,
        });

    } catch(error){
        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


const getBlogById = async(req, res)=>{
    try{
        const {id} = req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid Blog ID",
            });
        }
        const blog = await Blog.findById(id).populate("author", "username email");
        if(!blog){
            return res.status(404).json({
                success:false,
                message:"Blog not found",
            });
        }
        return res.status(200).json({
            success: true,
            blog,
        });
    } catch(err){
        return res.status(500).json({
            success: false,
            message:err.message
        });
    }
};


const updateBlog = async(req, res)=>{
    try{
        const {id}=req.params;
        const{title,content,category}=req.body;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid Blog ID",
            });
        }

        const blog = await Blog.findById(id);
        if(!blog){
            return res.status(404).json({
                success:false,
                message:"Blog not found",
            });
        }
        if(blog.author.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"You are not authorized to update this blog",
            });
        }
        const updatedBlog = await Blog.findByIdAndUpdate(
            id,{
                title,
                content,
                category,
            },
            {
                new:true,
                runValidators:true,
            }
        );

        if(!updatedBlog){
            return res.status(404).json({
                success:false,
                message:"Blog not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"Blog updated successfully",
            blog:updatedBlog,
        });

    } catch(error){
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
};

const deleteBlog = async(req, res)=>{
    try{
        const {id} = req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid Blog ID",
            });
        }

        const blog = await Blog.findById(id);
        if(!blog){
            return res.status(404).json({
                success:false,
                message:"Blog not found",
            });
        }
        if(blog.author.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"You are not authorized to delete this blog",
            });
        }
        const deletedBlog = await Blog.findByIdAndDelete(id);
        if(!deletedBlog){
            return res.status(404).json({
                success:false,
                message:"Blog not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"Blog deleted successfully",
        });
    } catch(error){
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
};

const getMyBlogs = async(req,res)=>{
    try{
        const myBlogs = await Blog.find({author:req.user._id,}).sort({createdAt:-1});
        return res.status(200).json({
            success:true,
            totalBlogs:myBlogs.length,
            myBlogs,
        });

    } catch(error){
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}


export {createBlog, getAllBlogs, getBlogById, updateBlog, deleteBlog, getMyBlogs};
