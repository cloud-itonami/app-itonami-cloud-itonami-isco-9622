import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateWorkOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialBudget: {
      displayName: 'MaterialBudget';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workOrderId: {
      displayName: 'WorkOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Moves a work order into the request-approval state for human-in-the-loop intervention when the governor returns an escalate verdict.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict: ActionParam.PrimitiveType<'string'>;

    readonly materialBudget?: ActionParam.PrimitiveType<'double'> | null;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workOrderId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves a work order into the request-approval state for human-in-the-loop intervention when the governor returns an escalate verdict.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateWorkOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateWorkOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves a work order into the request-approval state for human-in-the-loop intervention when the governor returns an escalate verdict.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorVerdict
 * @param {ActionParam.PrimitiveType<"double">} [materialBudget]
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workOrderId
 */
export interface escalateWorkOrder extends ActionDefinition<escalateWorkOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateWorkOrder';
    description: 'Moves a work order into the request-approval state for human-in-the-loop intervention when the governor returns an escalate verdict.';
    displayName: 'Escalate Work Order';
    modifiedEntities: {
      WorkOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateWorkOrder.ParamsDefinition;
    rid: 'ri.action.escalate-work-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-work-order';

    signatures: escalateWorkOrder.Signatures;
  };
  apiName: 'escalateWorkOrder';
  type: 'action';
  unsanitizedApiName: 'escalate-work-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateWorkOrder: escalateWorkOrder = {
  apiName: 'escalateWorkOrder',
  type: 'action',
  unsanitizedApiName: 'escalate-work-order',
  osdkMetadata: $osdkMetadata,
};
