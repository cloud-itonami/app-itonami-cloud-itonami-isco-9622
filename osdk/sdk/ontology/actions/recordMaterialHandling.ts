import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMaterialHandling {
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
    handledAt: {
      displayName: 'HandledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    handlingId: {
      displayName: 'HandlingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotTaskId: {
      displayName: 'RobotTaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyCheckPassed: {
      displayName: 'SafetyCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: true;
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
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Logs a material handling event performed by the robot, including weight, safety check, and physics probe results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly handlingId: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly robotTaskId: ActionParam.PrimitiveType<'string'>;

    readonly safetyCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a material handling event performed by the robot, including weight, safety check, and physics probe results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMaterialHandling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMaterialHandling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a material handling event performed by the robot, including weight, safety check, and physics probe results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [handledAt]
 * @param {ActionParam.PrimitiveType<"string">} handlingId
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"string">} robotTaskId
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyCheckPassed]
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightKg
 */
export interface recordMaterialHandling extends ActionDefinition<recordMaterialHandling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMaterialHandling';
    description: 'Logs a material handling event performed by the robot, including weight, safety check, and physics probe results.';
    displayName: 'Record Material Handling';
    modifiedEntities: {
      MaterialHandlingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMaterialHandling.ParamsDefinition;
    rid: 'ri.action.record-material-handling';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-material-handling';

    signatures: recordMaterialHandling.Signatures;
  };
  apiName: 'recordMaterialHandling';
  type: 'action';
  unsanitizedApiName: 'record-material-handling';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMaterialHandling: recordMaterialHandling = {
  apiName: 'recordMaterialHandling',
  type: 'action',
  unsanitizedApiName: 'record-material-handling',
  osdkMetadata: $osdkMetadata,
};
