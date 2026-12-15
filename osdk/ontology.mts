import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9622 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceRequest = defineObject({
  apiName: "ServiceRequest",
  displayName: "Service Request",
  pluralDisplayName: "Service Requests",
  description: "An incoming odd-job or repair request submitted by a patron, tracked through the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    patronName: str(),
    patronProvenance: str(),
    jobDescription: str(),
    urgencyLevel: int(),
    submittedAt: ts(),
    patronId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkOrder = defineObject({
  apiName: "WorkOrder",
  displayName: "Work Order",
  pluralDisplayName: "Work Orders",
  description: "An approved work order derived from a service request, governing the actor pipeline from intake through commit or hold.",
  primaryKeyPropertyApiName: "workOrderId",
  titlePropertyApiName: "workOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workOrderId: str(),
    status: str(),
    governorVerdict: str(),
    estimatedHours: dbl(),
    materialBudget: dbl(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialHandlingRecord = defineObject({
  apiName: "MaterialHandlingRecord",
  displayName: "Material Handling Record",
  pluralDisplayName: "Material Handling Records",
  description: "A record of physical material movement performed by the repair-support robot under governor supervision.",
  primaryKeyPropertyApiName: "handlingId",
  titlePropertyApiName: "handlingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handlingId: str(),
    materialType: str(),
    weightKg: dbl(),
    robotTaskId: str(),
    safetyCheckPassed: bool(),
    handledAt: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable ledger entry recording a state transition or decision within the actor pipeline for compliance and traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    pipelineState: str(),
    actorVerdict: str(),
    governorSignature: str(),
    recordedAt: ts(),
    workOrderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatronProfile = defineObject({
  apiName: "PatronProfile",
  displayName: "Patron Profile",
  pluralDisplayName: "Patron Profiles",
  description: "A persistent profile for a patron of the handyman practice, maintaining provenance and service history.",
  primaryKeyPropertyApiName: "patronId",
  titlePropertyApiName: "patronId",
  implementsInterfaces: interfaceMapping,
  properties: {
    patronId: str(),
    displayName: str(),
    provenanceToken: str(),
    totalJobsCompleted: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsTask = defineObject({
  apiName: "RoboticsTask",
  displayName: "Robotics Task",
  pluralDisplayName: "Robotics Tasks",
  description: "A discrete robotics task assigned to the repair-support robot, linked to a work order and material handling record.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    executionStatus: str(),
    physicsProbeResult: str(),
    startedAt: ts(),
    workOrderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPatronSubmittedRequests = defineLink({
  apiName: "patronSubmittedRequests",
  one: {
    object: objPatronProfile,
    metadata: {
      apiName: "submittedRequests",
      displayName: "submittedRequests",
      pluralDisplayName: "submittedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRequest,
    metadata: {
      apiName: "submittingPatron",
      displayName: "submittingPatron",
      pluralDisplayName: "submittingPatron",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "patronId",
});

export const linkRequestGeneratedWorkOrder = defineLink({
  apiName: "requestGeneratedWorkOrder",
  one: {
    object: objServiceRequest,
    metadata: {
      apiName: "generatedWorkOrders",
      displayName: "generatedWorkOrders",
      pluralDisplayName: "generatedWorkOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "originatingRequest",
      displayName: "originatingRequest",
      pluralDisplayName: "originatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkWorkOrderAssignedRoboticsTask = defineLink({
  apiName: "workOrderAssignedRoboticsTask",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "assignedRoboticsTasks",
      displayName: "assignedRoboticsTasks",
      pluralDisplayName: "assignedRoboticsTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsTask,
    metadata: {
      apiName: "governingWorkOrder",
      displayName: "governingWorkOrder",
      pluralDisplayName: "governingWorkOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workOrderId",
});

export const linkRoboticsTaskProducedHandlingRecord = defineLink({
  apiName: "roboticsTaskProducedHandlingRecord",
  one: {
    object: objRoboticsTask,
    metadata: {
      apiName: "producedHandlingRecords",
      displayName: "producedHandlingRecords",
      pluralDisplayName: "producedHandlingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialHandlingRecord,
    metadata: {
      apiName: "sourceRoboticsTask",
      displayName: "sourceRoboticsTask",
      pluralDisplayName: "sourceRoboticsTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkWorkOrderLedgerEntries = defineLink({
  apiName: "workOrderLedgerEntries",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedWorkOrder",
      displayName: "auditedWorkOrder",
      pluralDisplayName: "auditedWorkOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workOrderId",
});

export const actionSubmitServiceRequest = defineCreateObjectAction({
  objectType: objServiceRequest,
  apiName: "submit-service-request",
  displayName: "Submit Service Request",
  description: "Creates a new service request from a patron, validating provenance and initiating the actor pipeline intake state.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    patronName: reqStr(),
    patronProvenance: reqStr(),
    jobDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "approve-work-order",
  displayName: "Approve Work Order",
  description: "Transitions a work order from the govern state to decide, applying the governor verdict and appending an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    workOrderId: reqStr(),
    status: reqStr(),
    governorVerdict: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRoboticsTask = defineCreateObjectAction({
  objectType: objRoboticsTask,
  apiName: "dispatch-robotics-task",
  displayName: "Dispatch Robotics Task",
  description: "Assigns a robotics task to the repair-support robot for material handling or cleanup under governor supervision.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    executionStatus: reqStr(),
    physicsProbeResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMaterialHandling = defineCreateObjectAction({
  objectType: objMaterialHandlingRecord,
  apiName: "record-material-handling",
  displayName: "Record Material Handling",
  description: "Logs a material handling event performed by the robot, including weight, safety check, and physics probe results.",
  status: "active",
  parameterConfiguration: {
    handlingId: reqStr(),
    materialType: reqStr(),
    weightKg: reqDbl(),
    robotTaskId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "escalate-work-order",
  displayName: "Escalate Work Order",
  description: "Moves a work order into the request-approval state for human-in-the-loop intervention when the governor returns an escalate verdict.",
  status: "active",
  parameterConfiguration: {
    workOrderId: reqStr(),
    status: reqStr(),
    governorVerdict: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
