# CineFlow AI

An offline shot planner for AI-assisted filmmaking. Turn a sequence of actions into timed camera prompts and a sound cue sheet. No server, installation, account or API key required.

## Try it

Download the repository, extract it and open **index.html** in a modern browser. Edit the demo, or choose **Open plan** and load **example.json** for a vertical short.

Enter one shot per line. Separate fields with a vertical bar.

```text
4 | Wide tracking shot | A courier cycles past the station | Bicycle chain
2.5 | Close-up | The courier looks up
```

Use 0.1–600 seconds with up to three decimal places. Camera and action are required. Sound is optional. Avoid vertical bars in the descriptions.

The planner repeats your character and look notes in every prompt. Copy the prompts into your preferred video tool and adapt the durations to the model. CineFlow uses templates and does not generate video or audio. No data is sent to a model.

## Files you can export

- **Save plan** stores editable JSON. Save before closing the tab. There is no automatic storage.
- **TXT** saves the prompt sheet and sound notes.
- **Shot CSV** exports shot boundaries in milliseconds and descriptions for spreadsheets.
- **Cue SRT** puts sound notes on a subtitle timeline for editing. Silent shots leave gaps. These are markers, not an audio track.

## Development

The standalone HTML contains the UI and a separate engine script. Run `node test.cjs` with Node.js 20+ to test the engine. No npm packages are needed.

Contributions welcome. Include a small example and a regression test with timing or export fixes. Please use original material in sample plans.

## License

MIT. See LICENSE.
