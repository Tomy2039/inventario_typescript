export default interface IEquipment {
  name: string;
  type: "laptop" | "desktop" | "monitor" | "printer" | "server" | "other";
  status: "reservado" | "disponible" | "mantenimiento" | "retirado";
  specifications: {
    processor?: string;
    ram?: string;
    storage?: string;
  };
  assignedTo?: string;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IEquipmentCreate extends Omit<IEquipment, "assignedTo"> {}

export interface IEquipmentUpdate
  extends Omit<IEquipment, "assignedTo" | "type" | "name"> {}

export interface IAsignarEquipamiento {
  assignedTo?: string;
  equipmentId: string;
}
