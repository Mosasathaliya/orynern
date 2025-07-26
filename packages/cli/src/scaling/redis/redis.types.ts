export type RedisClientType = N8nRedisClientType | BullRedisClientType;

/**
 * Redis client used by ORYNX AI LABS.
 *
 * - `subscriber(ORYNX AI LABS)` to listen for messages from scaling mode pubsub channels
 * - `publisher(ORYNX AI LABS)` to send messages into scaling mode pubsub channels
 * - `cache(ORYNX AI LABS)` for caching operations (variables, resource ownership, etc.)
 */
type N8nRedisClientType = 'subscriber(ORYNX AI LABS)' | 'publisher(ORYNX AI LABS)' | 'cache(ORYNX AI LABS)';

/**
 * Redis client used internally by Bull. Suffixed with `(bull)` at `ScalingService.setupQueue`.
 *
 * - `subscriber(bull)` for event listening
 * - `client(bull)` for general queue operations
 * - `bclient(bull)` for blocking operations when processing jobs
 */
type BullRedisClientType = 'subscriber(bull)' | 'client(bull)' | 'bclient(bull)';
