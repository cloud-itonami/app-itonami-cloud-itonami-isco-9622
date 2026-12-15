export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9622" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-962-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.handymanpracticeisco9622" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9622" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Handyman Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 9622 odd-job practice where a governor-gated actor coordinates repair work, material handling, and audit-ledger compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/handyman-practice-isco-9622-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceRequest": "requestId",
  "WorkOrder": "workOrderId",
  "MaterialHandlingRecord": "handlingId",
  "AuditLedgerEntry": "ledgerEntryId",
  "PatronProfile": "patronId",
  "RoboticsTask": "taskId"
} as const;
export const ACTION_BINDINGS = {
  "submit-service-request": {
    "objectType": "ServiceRequest",
    "primaryKey": "requestId"
  },
  "approve-work-order": {
    "objectType": "WorkOrder",
    "primaryKey": "workOrderId"
  },
  "dispatch-robotics-task": {
    "objectType": "RoboticsTask",
    "primaryKey": "taskId"
  },
  "record-material-handling": {
    "objectType": "MaterialHandlingRecord",
    "primaryKey": "handlingId"
  },
  "escalate-work-order": {
    "objectType": "WorkOrder",
    "primaryKey": "workOrderId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
