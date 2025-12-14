const Service = require("../models/service.model");

exports.createService = async (req, res) => {
  try {
    const { name, description, parentId } = req.body;

    const service = await Service.create({
      name,
      description,
      parentId: parentId || null,
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.findAll({
      where: { parentId: null },
      include: [
        {
          model: Service,
          as: "subServices",
        },
      ],
    });

    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id, {
      include: [
        {
          model: Service,
          as: "subServices",
        },
        {
          model: Service,
          as: "parentService",
        },
      ],
    });

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateService = async (req, res) => {
  try {
    const { name, description, parentId } = req.body;

    const service = await Service.findByPk(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    await service.update({
      name,
      description,
      parentId,
    });

    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    await service.destroy();
    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
