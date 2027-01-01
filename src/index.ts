import { Authorizer } from "./api-gateway/authorizer";
import * as IWebSocket from "./api-gateway/websocket";
import { FunctionHandler } from "./functionHandler";
import { Http } from "./http";
import {
    Budget,
    CloudLogging,
    ContainerRegistry,
    DataStreams,
    IotCore,
    Mail,
    Max,
    MessageQueue,
    ObjectStorage,
    Telegram,
    Timer,
    Vk,
    YandexForms,
    YandexMessenger,
} from "./triggers";

export namespace Handler {
    export namespace ApiGateway {
        export type Authorizer = FunctionHandler<
            Authorizer.Event,
            Authorizer.Result
        >;
        export namespace WebSocket {
            export type Connect = FunctionHandler<
                IWebSocket.ConnectEvent,
                Http.Result
            >;
            export type Message = FunctionHandler<
                IWebSocket.MessageEvent,
                Http.Result
            >;
            export type Disconnect = FunctionHandler<
                IWebSocket.DisconnectEvent,
                Http.Result
            >;
        }
    }

    // @deprecated use `ApiGateway.Authorizer` instead
    export type ApiGatewayAuthorizer = ApiGateway.Authorizer;

    export type Http = FunctionHandler<Http.Event, Http.Result>;
    export type ObjectStorage = FunctionHandler<ObjectStorage.Event, any>;
    export type Timer = FunctionHandler<Timer.Event, any>;
    export type MessageQueue = FunctionHandler<MessageQueue.Event, any>;
    export type IotCore = FunctionHandler<IotCore.Event, any>;
    export type DataStreams = FunctionHandler<DataStreams.Event, any>;
    export type ContainerRegistry = FunctionHandler<ContainerRegistry.Event, any>;
    export type CloudLogging = FunctionHandler<CloudLogging.Event, any>;
    export type Budget = FunctionHandler<Budget.Event, any>;
    export type Mail = FunctionHandler<Mail.Event, any>;
    export type Max = FunctionHandler<Max.Event, any>;
    export type Telegram = FunctionHandler<Telegram.Event, any>;
    export type Vk = FunctionHandler<Vk.Event, any>;
    export type YandexForms = FunctionHandler<YandexForms.Event, any>;
    export type YandexMessenger = FunctionHandler<YandexMessenger.Event, any>;
}
