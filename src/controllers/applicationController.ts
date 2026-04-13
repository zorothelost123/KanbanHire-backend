import { Response } from 'express';
import Application from '../models/Application';
import { AuthRequest } from '../middleware/authMiddleware';

// @desc    Get all active applications for Kanban board
// @route   GET /api/applications
// @access  Private
export const getApplications = async (req: AuthRequest, res: Response) => {
  try {
    const applications = await Application.find({ user: req.user!.id });
    res.json(applications);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error fetching applications', error: error.message });
  }
};

// @desc    Create an Application (Kanban card)
// @route   POST /api/applications
// @access  Private
export const createApplication = async (req: AuthRequest, res: Response) => {
  try {
    const newApp = await Application.create({
      ...req.body,
      user: req.user!.id,
    });
    res.status(201).json(newApp);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error creating application', error: error.message });
  }
};

// @desc    Update Application (Handles Drag & Drop status updates + Field Edits)
// @route   PUT /api/applications/:id
// @access  Private
export const updateApplication = async (req: AuthRequest, res: Response) => {
  try {
    const app = await Application.findById(req.params.id);

    if (!app) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Ensure user owns this application
    if (app.user.toString() !== req.user!.id) {
      return res.status(401).json({ message: 'Not authorized to modify this application' });
    }

    const updatedApp = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedApp);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error updating application', error: error.message });
  }
};

// @desc    Delete Application
// @route   DELETE /api/applications/:id
// @access  Private
export const deleteApplication = async (req: AuthRequest, res: Response) => {
  try {
    const app = await Application.findById(req.params.id);

    if (!app) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Ensure user owns this application
    if (app.user.toString() !== req.user!.id) {
      return res.status(401).json({ message: 'Not authorized to delete this application' });
    }

    await app.deleteOne();
    res.json({ message: 'Application removed' });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error deleting application', error: error.message });
  }
};
