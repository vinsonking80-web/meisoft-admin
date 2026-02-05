const wordStyle = {
    display: 'inline-flex',
    width: '20px',
    height: '20px',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '14px',
    color: '#fff',
    borderRadius:'50%'
}
export default {
    name: 'word',
    props: {
        bgColor: {
            type: String,
            default: '#d43030'
        },
        text: {
            type: String,
            default: '无'
        }
    },
    render() {
        // this.$scopedSlots.default()
        return <span style={Object.assign(wordStyle, { backgroundColor: this.bgColor })}>{this.text}</span>
    }
}