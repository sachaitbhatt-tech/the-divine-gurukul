/*
 * Fallback entry point for deployments that cannot register /sw.js.
 * Keep the implementation in the root canonical worker.
 */

importScripts("/sw.js");
