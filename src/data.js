export const devices = [
  {
    id: 1,
    name: "Router-01",
    type: "Router",
    ip: "10.0.0.1",
    vendor: "Cisco",
    location: "DC-1",
    status: "Online",
    alert: "High CPU usage detected",
    alert_type: "info"
  },
  {
    id: 2,
    name: "Switch-01",
    type: "Switch",
    ip: "10.0.0.2",
    vendor: "Cisco",
    location: "DC-1",
    status: "Online",
    alert: "None",
    alert_type: "info"
  },
  {
    id: 3,
    name: "Firewall-01",
    type: "Firewall",
    ip: "10.0.0.3",
    vendor: "Fortinet",
    location: "DC-2",
    status: "Offline",
    alert: "Firewall service down",
    alert_type: "info"
  },
  {
    id: 4,
    name: "Router-02",
    type: "Router",
    ip: "10.0.1.1",
    vendor: "Juniper",
    location: "DC-2",
    status: "Online",
    alert: "None",
    alert_type: "secondary"
  },
  {
    id: 5,
    name: "Switch-02",
    type: "Switch",
    ip: "10.0.1.2",
    vendor: "Arista",
    location: "DC-3",
    status: "Online",
    alert: "Port utilization exceeded threshold",
    alert_type: "success"
  },
  {
    id: 6,
    name: "LoadBalancer-01",
    type: "Load Balancer",
    ip: "10.0.1.3",
    vendor: "F5",
    location: "DC-3",
    status: "Offline",
    alert: "Device unreachable",
    alert_type: "danger"
  },
];