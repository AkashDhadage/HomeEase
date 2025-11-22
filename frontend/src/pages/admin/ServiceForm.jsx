import { useEffect, useState } from "react";
import API from "../../api/axios";

const ServiceForm = () => {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    icon: "",
    color: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await API.get("/admin/services");
        setServices(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchServices();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/services", formData);
      setFormData({ name: "", icon: "", color: "", price: "", description: "" }); // Reset form
      // Fetch services again to update the list
      const res = await API.get("/admin/services");
      setServices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Add New Service</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          name="name"
          placeholder="Service Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border p-2 mb-2 w-full"
        />
        <input
          type="text"
          name="icon"
          placeholder="Icon URL"
          value={formData.icon}
          onChange={handleChange}
          required
          className="border p-2 mb-2 w-full"
        />
        <input
          type="text"
          name="color"
          placeholder="Color"
          value={formData.color}
          onChange={handleChange}
          required
          className="border p-2 mb-2 w-full"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          className="border p-2 mb-2 w-full"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          className="border p-2 mb-2 w-full"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Service
        </button>
      </form>

      <h2 className="text-lg font-semibold mb-2">Existing Services</h2>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Icon</th>
            <th className="border px-4 py-2">Color</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">Description</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service._id}>
              <td className="border px-4 py-2">{service.name}</td>
              <td className="border px-4 py-2">{service.icon}</td>
              <td className="border px-4 py-2">{service.color}</td>
              <td className="border px-4 py-2">{service.price}</td>
              <td className="border px-4 py-2">{service.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ServiceForm;