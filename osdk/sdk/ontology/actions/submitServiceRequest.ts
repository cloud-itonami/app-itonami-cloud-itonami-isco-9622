import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitServiceRequest {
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
    jobDescription: {
      displayName: 'JobDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patronId: {
      displayName: 'PatronId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    patronName: {
      displayName: 'PatronName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patronProvenance: {
      displayName: 'PatronProvenance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new service request from a patron, validating provenance and initiating the actor pipeline intake state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobDescription: ActionParam.PrimitiveType<'string'>;

    readonly patronId?: ActionParam.PrimitiveType<'string'> | null;

    readonly patronName: ActionParam.PrimitiveType<'string'>;

    readonly patronProvenance: ActionParam.PrimitiveType<'string'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new service request from a patron, validating provenance and initiating the actor pipeline intake state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitServiceRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitServiceRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new service request from a patron, validating provenance and initiating the actor pipeline intake state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobDescription
 * @param {ActionParam.PrimitiveType<"string">} [patronId]
 * @param {ActionParam.PrimitiveType<"string">} patronName
 * @param {ActionParam.PrimitiveType<"string">} patronProvenance
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitServiceRequest extends ActionDefinition<submitServiceRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitServiceRequest';
    description: 'Creates a new service request from a patron, validating provenance and initiating the actor pipeline intake state.';
    displayName: 'Submit Service Request';
    modifiedEntities: {
      ServiceRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitServiceRequest.ParamsDefinition;
    rid: 'ri.action.submit-service-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-service-request';

    signatures: submitServiceRequest.Signatures;
  };
  apiName: 'submitServiceRequest';
  type: 'action';
  unsanitizedApiName: 'submit-service-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitServiceRequest: submitServiceRequest = {
  apiName: 'submitServiceRequest',
  type: 'action',
  unsanitizedApiName: 'submit-service-request',
  osdkMetadata: $osdkMetadata,
};
