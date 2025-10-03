package app.snabbit.controller;

import app.snabbit.model.ServiceEntity;
import app.snabbit.service.ServiceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class ServiceController {

    private final ServiceService serviceService;

    public ServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    @GetMapping("/service")
    public List<ServiceEntity> getAllService() {
        return serviceService.getAllServices();
    }
    @PostMapping("/service")
    public ServiceEntity saveService(@RequestBody ServiceEntity serviceEntity)
    {
        return serviceService.savaServiceEntity(serviceEntity);
    }
    @GetMapping("/admin/service")
    public List<ServiceEntity> getAllServiceAdmin() {
        return serviceService.getAllServicesAdmin();
    }
    @DeleteMapping("/service/{id}")
    public ServiceEntity deleteServiceAdmin(@PathVariable("id") int id) {
        return serviceService.deleteServiceById(id);
    }
    @DeleteMapping("/admin/service/{uniqueid}")
    public ServiceEntity deleteService(@PathVariable("uniqueid") String uniqueid) {
        return serviceService.deleteServiceByUniqueId(uniqueid);
    }
}
