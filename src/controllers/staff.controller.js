const Staff = require("../models/staff.model");
const Service = require("../models/service.model");

exports.createStaff = async (req, res) => {
  try {
    const staff = await Staff.create(req.body);
    res.status(201).json(staff);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.assignStaffToService = async (req, res) => {
  try {
    const { staffId, serviceId } = req.body;

    const staff = await Staff.findByPk(staffId);
    const service = await Service.findByPk(serviceId);

    if (!staff || !service) {
      return res.status(404).json({ message: "Staff or Service not found" });
    }

    await service.addStaff(staff);

    res.json({ message: "Staff assigned to service successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStaffWithServices = async (req, res) => {
  const staff = await Staff.findByPk(req.params.id, {
    include: Service,
  });

  res.json(staff);
};
